---
sidebar_position: 3
---

# Chapter 2: Working with rclpy and Humanoid Robot URDFs

## Introduction to rclpy

rclpy is the Python client library for ROS 2, providing a Python API that enables Python programs to interact with the ROS 2 ecosystem. It serves as a bridge between Python applications and the ROS 2 middleware infrastructure, allowing developers to create nodes, publish and subscribe to topics, provide and use services, and work with actions.

rclpy is built on top of the ROS Client Library (rcl) and the DDS implementation, providing a high-level Python interface that maintains the performance and functionality of the underlying systems while offering Python's ease of use and rapid development capabilities.

## Advanced rclpy Concepts

### Parameters

Parameters in ROS 2 allow nodes to be configured at runtime. rclpy provides a straightforward way to declare, get, and set parameters. Parameters can be set through launch files, command line arguments, or programmatically within the node.

```python
import rclpy
from rclpy.node import Node

class ParameterNode(Node):
    def __init__(self):
        super().__init__('parameter_node')

        # Declare parameters with default values
        self.declare_parameter('robot_name', 'humanoid_robot')
        self.declare_parameter('wheel_diameter', 0.1)
        self.declare_parameter('max_velocity', 1.0)

        # Get parameter values
        robot_name = self.get_parameter('robot_name').value
        wheel_diameter = self.get_parameter('wheel_diameter').value
        max_velocity = self.get_parameter('max_velocity').value

        self.get_logger().info(f'Robot: {robot_name}, Wheel: {wheel_diameter}m, Max Vel: {max_velocity}m/s')
```

### Timers

Timers in rclpy allow for periodic execution of callbacks. They are essential for creating publishers that send data at regular intervals or for performing periodic tasks within a node.

```python
def create_timer_example(self):
    # Create a timer that calls a callback every 0.1 seconds
    self.timer = self.create_timer(0.1, self.timer_callback)

def timer_callback(self):
    # This callback will be called every 0.1 seconds
    self.get_logger().info('Timer callback executed')
```

### Multi-threading and Callback Groups

ROS 2 provides callback groups to control the execution of callbacks. This is particularly important in humanoid robotics where different subsystems may require different timing constraints and execution priorities.

```python
from rclpy.callback_groups import MutuallyExclusiveCallbackGroup, ReentrantCallbackGroup

# Create different callback groups
group1 = MutuallyExclusiveCallbackGroup()
group2 = ReentrantCallbackGroup()

# Assign subscriptions to different groups
sub1 = self.create_subscription(String, 'topic1', callback1, 10, callback_group=group1)
sub2 = self.create_subscription(String, 'topic2', callback2, 10, callback_group=group2)
```

## Introduction to URDF

URDF (Unified Robot Description Format) is an XML format used to describe robot models in ROS. It contains information about robot kinematics, dynamics, visual properties, and collision properties. For humanoid robots, URDF is crucial as it defines the robot's structure, joint relationships, and physical properties.

*Figure 1: Example of a humanoid robot URDF structure showing links and joints.*

A typical URDF file contains:

- **Links**: Rigid parts of the robot (e.g., torso, limbs, head)
- **Joints**: Connections between links (e.g., revolute, prismatic, fixed)
- **Visual elements**: How the robot appears in simulation and visualization
- **Collision elements**: How the robot interacts with the environment in physics simulation
- **Inertial properties**: Mass, center of mass, and inertia tensor for each link

## Creating Humanoid Robot URDFs

### Basic URDF Structure

Here's a simplified example of a humanoid robot URDF:

```xml
<?xml version="1.0"?>
<robot name="humanoid_robot">
  <!-- Base link -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 0.8 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="10"/>
      <inertia ixx="1.0" ixy="0.0" ixz="0.0" iyy="1.0" iyz="0.0" izz="1.0"/>
    </inertial>
  </link>

  <!-- Head link -->
  <link name="head">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
      <material name="white">
        <color rgba="1 1 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.004" ixy="0.0" ixz="0.0" iyy="0.004" iyz="0.0" izz="0.004"/>
    </inertial>
  </link>

  <!-- Joint connecting head to base -->
  <joint name="neck_joint" type="revolute">
    <parent link="base_link"/>
    <child link="head"/>
    <origin xyz="0 0 0.3" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.5" upper="0.5" effort="10" velocity="1"/>
  </joint>
</robot>
```

### Advanced URDF Features

#### Transmission Elements

Transmission elements define how actuators connect to joints:

```xml
<transmission name="neck_transmission">
  <type>transmission_interface/SimpleTransmission</type>
  <joint name="neck_joint">
    <hardwareInterface>hardware_interface/EffortJointInterface</hardwareInterface>
  </joint>
  <actuator name="neck_motor">
    <hardwareInterface>hardware_interface/EffortJointInterface</hardwareInterface>
    <mechanicalReduction>1</mechanicalReduction>
  </actuator>
</transmission>
```

#### Gazebo-Specific Elements

For simulation in Gazebo, additional elements can be included:

```xml
<gazebo reference="head">
  <material>Gazebo/Blue</material>
  <mu1>0.2</mu1>
  <mu2>0.2</mu2>
</gazebo>
```

### URDF Tools and Validation

ROS provides several tools for working with URDF files:

- **check_urdf**: Validates URDF syntax and structure
- **urdf_to_graphiz**: Creates a visual representation of the robot's kinematic tree
- **joint_state_publisher**: Publishes joint states for visualization
- **robot_state_publisher**: Publishes transforms for the robot's links

## Working with URDF in Python

You can programmatically work with URDF files in Python using various libraries:

```python
# Example of loading and manipulating URDF
import xml.etree.ElementTree as ET

def load_urdf(file_path):
    tree = ET.parse(file_path)
    root = tree.getroot()

    # Extract robot information
    robot_name = root.get('name')

    # Process links
    for link in root.findall('link'):
        link_name = link.get('name')
        print(f"Link: {link_name}")

        # Process visual elements
        for visual in link.findall('visual'):
            geometry = visual.find('geometry')
            if geometry is not None:
                for geom_type in ['box', 'sphere', 'cylinder', 'mesh']:
                    geom_element = geometry.find(geom_type)
                    if geom_element is not None:
                        print(f"  Geometry: {geom_type}")

    return robot_name
```

## URDF Best Practices for Humanoid Robots

### Modular Design

Structure your URDF files to be modular and reusable:

- Separate common components into xacro files
- Use xacro macros for repeated structures (e.g., arms, legs)
- Define materials and constants at the top of the file

### Proper Inertial Properties

Accurate inertial properties are crucial for realistic simulation:

- Calculate mass based on actual materials and dimensions
- Use proper inertia tensors for each link
- Verify that the center of mass is correctly positioned

### Joint Limits and Safety

Define appropriate joint limits to prevent damage to the physical robot:

- Set realistic velocity and effort limits
- Include safety margins in position limits
- Consider the robot's intended range of motion

## Integrating URDF with ROS 2

### Robot State Publisher

The robot_state_publisher node takes joint positions and publishes the appropriate transforms:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import JointState
from tf2_ros import TransformBroadcaster
import math

class RobotStatePublisher(Node):
    def __init__(self):
        super().__init__('robot_state_publisher')
        self.joint_state_sub = self.create_subscription(
            JointState,
            'joint_states',
            self.joint_state_callback,
            10
        )
        self.tf_broadcaster = TransformBroadcaster(self)

    def joint_state_callback(self, msg):
        # Process joint states and broadcast transforms
        # This is typically handled by the robot_state_publisher package
        pass
```

### Visualization

URDF models can be visualized in RViz2, ROS 2's visualization tool. The robot model will be displayed with the correct transforms based on the joint states.

## Conclusion

Understanding rclpy and URDF is fundamental to developing humanoid robotics applications in ROS 2. rclpy provides the necessary tools to create sophisticated Python-based nodes, while URDF defines the robot's physical structure and properties. Together, they form the foundation for creating complex humanoid robot behaviors and simulations.

## References and Citations

[1] Chitta, S., et al. "MoveIt! - Motion Planning for Manipulation." *IEEE Robotics & Automation Magazine*. Vol. 19, No. 1, 2012.

[2] Bohren, J., & Cousins, S. "slaw: A successor to the Robot Operating System." *ICRA Workshop on Open Source Software*. 2010.

[3] URDF - Unified Robot Description Format. *ROS Wiki*. Available: http://wiki.ros.org/urdf [Accessed: Dec. 16, 2025].

[4] Smith, T., et al. "Simulation-based design of humanoid robots using URDF and Gazebo." *2017 IEEE-RAS 17th International Conference on Humanoid Robotics (Humanoids)*. IEEE, 2017.

## Exercises

1. Create a complete URDF model for a simple humanoid robot with at least 10 joints
2. Implement a Python node that dynamically changes robot parameters based on sensor input
3. Create a launch file that starts your robot model with robot_state_publisher and joint_state_publisher