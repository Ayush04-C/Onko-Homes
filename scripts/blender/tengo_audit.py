import bpy
import json
import os
import sys
from collections import Counter
from mathutils import Vector


def script_args():
    argv = sys.argv
    return argv[argv.index("--") + 1 :] if "--" in argv else []


def world_corners(obj):
    return [obj.matrix_world @ Vector(corner) for corner in obj.bound_box]


def material_record(material):
    textures = []
    if material and material.use_nodes and material.node_tree:
        for node in material.node_tree.nodes:
            if node.type != "TEX_IMAGE" or node.image is None:
                continue
            image = node.image
            textures.append(
                {
                    "node": node.name,
                    "image": image.name,
                    "source": image.source,
                    "packed": bool(image.packed_file),
                    "filepath": bpy.path.abspath(image.filepath) if image.filepath else "",
                    "size": list(image.size),
                    "colorspace": image.colorspace_settings.name,
                }
            )
    return {
        "name": material.name if material else "<none>",
        "blend_method": getattr(material, "surface_render_method", "DITHERED"),
        "use_nodes": bool(material and material.use_nodes),
        "textures": textures,
    }


def main():
    args = script_args()
    if len(args) != 2:
        raise SystemExit("Usage: blender --background --python tengo_audit.py -- INPUT.glb OUTPUT.json")

    input_path = os.path.abspath(args[0])
    output_path = os.path.abspath(args[1])
    os.makedirs(os.path.dirname(output_path), exist_ok=True)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=input_path)

    objects = list(bpy.context.scene.objects)
    meshes = [obj for obj in objects if obj.type == "MESH"]
    materials = {mat.name: mat for mat in bpy.data.materials}
    material_uses = Counter(
        slot.material.name
        for obj in meshes
        for slot in obj.material_slots
        if slot.material is not None
    )

    bounds_points = [point for obj in meshes for point in world_corners(obj)]
    minimum = Vector((min(point[i] for point in bounds_points) for i in range(3)))
    maximum = Vector((max(point[i] for point in bounds_points) for i in range(3)))
    size = maximum - minimum
    center = (minimum + maximum) * 0.5

    mesh_records = []
    for obj in meshes:
        mesh_records.append(
            {
                "name": obj.name,
                "vertices": len(obj.data.vertices),
                "edges": len(obj.data.edges),
                "polygons": len(obj.data.polygons),
                "material_slots": [
                    slot.material.name if slot.material else "<none>" for slot in obj.material_slots
                ],
                "dimensions": list(obj.dimensions),
                "location": list(obj.location),
                "scale": list(obj.scale),
            }
        )

    report = {
        "source": input_path,
        "file_size_bytes": os.path.getsize(input_path),
        "blender_version": bpy.app.version_string,
        "scene": {
            "object_count": len(objects),
            "object_types": dict(Counter(obj.type for obj in objects)),
            "mesh_count": len(meshes),
            "vertices": sum(len(obj.data.vertices) for obj in meshes),
            "polygons": sum(len(obj.data.polygons) for obj in meshes),
            "materials": len(materials),
            "images": len(bpy.data.images),
        },
        "bounds": {
            "minimum": list(minimum),
            "maximum": list(maximum),
            "size": list(size),
            "center": list(center),
        },
        "materials": [
            {**material_record(material), "slot_uses": material_uses.get(name, 0)}
            for name, material in sorted(materials.items())
        ],
        "largest_meshes": sorted(mesh_records, key=lambda item: item["polygons"], reverse=True)[:80],
        "cameras": [obj.name for obj in objects if obj.type == "CAMERA"],
        "lights": [obj.name for obj in objects if obj.type == "LIGHT"],
        "root_objects": [obj.name for obj in objects if obj.parent is None],
    }

    with open(output_path, "w", encoding="utf-8") as handle:
        json.dump(report, handle, indent=2)

    print(json.dumps(report["scene"], indent=2))
    print(json.dumps(report["bounds"], indent=2))
    print(f"Audit written to {output_path}")


if __name__ == "__main__":
    main()
