import bpy
import math
import os
import sys
from mathutils import Vector


ANGLES = (0, 45, 90, 135, 180, 225, 270, 315, 360)


def script_args():
    argv = sys.argv
    return argv[argv.index("--") + 1 :] if "--" in argv else []


def bounds_for(objects):
    points = [obj.matrix_world @ Vector(corner) for obj in objects for corner in obj.bound_box]
    minimum = Vector(min(point[i] for point in points) for i in range(3))
    maximum = Vector(max(point[i] for point in points) for i in range(3))
    return minimum, maximum


def point_at(obj, target):
    obj.rotation_euler = (target - obj.location).to_track_quat("-Z", "Y").to_euler()


def make_principled_material(name, base_color, roughness, metallic=0.0):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    principled = material.node_tree.nodes.get("Principled BSDF")
    principled.inputs["Base Color"].default_value = (*base_color, 1.0)
    principled.inputs["Roughness"].default_value = roughness
    principled.inputs["Metallic"].default_value = metallic
    return material


def add_area_light(name, location, energy, size, color):
    data = bpy.data.lights.new(name=name, type="AREA")
    data.energy = energy
    data.shape = "DISK"
    data.size = size
    data.color = color
    obj = bpy.data.objects.new(name=name, object_data=data)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    point_at(obj, Vector((0.0, 0.0, 2.0)))
    return obj


def configure_scene(scene, width, height, samples):
    engine_items = {
        item.identifier for item in scene.render.bl_rna.properties["engine"].enum_items
    }
    scene.render.engine = (
        "BLENDER_EEVEE_NEXT"
        if "BLENDER_EEVEE_NEXT" in engine_items
        else "BLENDER_EEVEE"
    )
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.film_transparent = False
    scene.render.use_file_extension = True

    if hasattr(scene, "eevee"):
        scene.eevee.taa_render_samples = samples
    if hasattr(scene, "render"):
        scene.render.image_settings.color_depth = "8"

    if scene.world is None:
        scene.world = bpy.data.worlds.new("TENGO_WORLD")
    scene.world.color = (0.003, 0.006, 0.007)
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except TypeError:
        pass


def main():
    args = script_args()
    if len(args) < 2:
        raise SystemExit(
            "Usage: blender --background --python tengo_render_orbit.py -- INPUT.glb OUTPUT_DIR [WIDTH HEIGHT SAMPLES CAMERA_OFFSET_DEG]"
        )

    input_path = os.path.abspath(args[0])
    output_dir = os.path.abspath(args[1])
    width = int(args[2]) if len(args) > 2 else 1280
    height = int(args[3]) if len(args) > 3 else 720
    samples = int(args[4]) if len(args) > 4 else 64
    camera_offset = float(args[5]) if len(args) > 5 else 0.0
    os.makedirs(output_dir, exist_ok=True)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=input_path)

    scene = bpy.context.scene
    configure_scene(scene, width, height, samples)

    meshes = [obj for obj in scene.objects if obj.type == "MESH"]
    minimum, maximum = bounds_for(meshes)
    size = maximum - minimum
    center = (minimum + maximum) * 0.5

    root = bpy.data.objects.new("TENGO_TURNTABLE_ROOT", None)
    scene.collection.objects.link(root)
    for obj in list(scene.objects):
        if obj is root or obj.parent is not None:
            continue
        matrix = obj.matrix_world.copy()
        obj.parent = root
        obj.matrix_world = matrix

    hover = max(0.55, size.z * 0.12)
    root.location = Vector((-center.x, -center.y, -minimum.z + hover))
    bpy.context.view_layer.update()

    target = Vector((0.0, 0.0, hover + size.z * 0.46))
    diagonal = math.hypot(size.x, size.y)
    lens = 52.0
    horizontal_fov = 2.0 * math.atan(36.0 / (2.0 * lens))
    radius = (diagonal * 0.5) / math.tan(horizontal_fov * 0.5) * 1.35
    camera_height = target.z + size.z * 0.24

    camera_data = bpy.data.cameras.new("TENGO_CAMERA")
    camera_data.lens = lens
    camera_data.sensor_width = 36.0
    camera_data.dof.use_dof = False
    camera = bpy.data.objects.new("TENGO_CAMERA", camera_data)
    scene.collection.objects.link(camera)
    scene.camera = camera

    plane_size = max(size.x, size.y) * 6.0
    bpy.ops.mesh.primitive_plane_add(size=plane_size, location=(0.0, 0.0, 0.0))
    stage = bpy.context.active_object
    stage.name = "OBSIDIAN_STAGE"
    stage.data.materials.append(
        make_principled_material("Obsidian stage", (0.004, 0.008, 0.008), roughness=0.68, metallic=0.05)
    )

    light_distance = diagonal * 0.72
    light_height = hover + size.z * 1.72
    light_size = max(size.x, size.y) * 0.52
    for index, (x_sign, y_sign, energy, color) in enumerate(
        (
            (-1, -1, 1350, (1.0, 0.82, 0.67)),
            (1, -1, 1050, (0.72, 0.84, 1.0)),
            (1, 1, 1200, (0.58, 0.82, 0.70)),
            (-1, 1, 950, (1.0, 0.76, 0.58)),
        )
    ):
        add_area_light(
            f"Stage area {index + 1}",
            (x_sign * light_distance, y_sign * light_distance, light_height),
            energy,
            light_size,
            color,
        )

    add_area_light(
        "Top softbox",
        (0.0, 0.0, hover + size.z * 2.8),
        1550,
        diagonal * 0.78,
        (0.86, 0.94, 1.0),
    )

    world = scene.world
    world.use_nodes = True
    background = world.node_tree.nodes.get("Background")
    background.inputs["Color"].default_value = (0.002, 0.010, 0.008, 1.0)
    background.inputs["Strength"].default_value = 0.11

    for angle in ANGLES:
        radians = math.radians(angle + camera_offset)
        camera.location = Vector(
            (
                math.sin(radians) * radius,
                -math.cos(radians) * radius,
                camera_height,
            )
        )
        point_at(camera, target)
        scene.render.filepath = os.path.join(output_dir, f"tengo-real-a{angle:03d}.png")
        bpy.ops.render.render(write_still=True)
        print(f"Rendered {scene.render.filepath}")

    blend_path = os.path.join(output_dir, "tengo-real-orbit-stage.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"Saved staged Blender file to {blend_path}")


if __name__ == "__main__":
    main()
