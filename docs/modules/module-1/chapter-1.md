---
sidebar_position: 2
---

# Chapter 1: Introduction to ROS 2 Middleware

## Introduction to ROS 2

Robot Operating System 2 (ROS 2) is not an operating system in the traditional sense, but rather a flexible framework for writing robot software. It provides a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms, from wheeled robots to humanoid robots.

ROS 2 is the next generation of the Robot Operating System, designed to address the limitations of ROS 1 and provide enhanced features for modern robotics applications. The primary improvements in ROS 2 include improved real-time support, better security, and more flexible deployment options.

## Architecture of ROS 2

### DDS (Data Distribution Service)

ROS 2 uses DDS (Data Distribution Service) as its underlying communication middleware. DDS is a specification that provides a standardized interface for data-centric connectivity. It defines a set of APIs that enable platform-independent, real-time, reliable, and scalable data exchange between publishers and subscribers.

*Figure 1: ROS 2 architecture showing the relationship between applications, client libraries, and DDS implementations.*

DDS provides several key benefits for robotics applications:

- **Real-time performance**: DDS is designed for real-time systems with predictable timing characteristics
- **Reliability**: It provides built-in mechanisms for data delivery assurance
- **Scalability**: It supports both local and distributed systems
- **Interoperability**: Multiple DDS implementations can interoperate seamlessly

### Nodes

In ROS 2, a node is a process that performs computation. Nodes are the fundamental building blocks of a ROS 2 application. Each node can perform specific functions such as sensor data processing, actuator control, or decision-making algorithms.

Nodes in ROS 2 are implemented using client libraries. The primary client libraries are:

- **rclcpp**: C++ client library
- **rclpy**: Python client library
- **rcl**: C client library (used by other client libraries)

### Topics and Messages

Topics are named buses over which nodes exchange messages. Messages are the data structures that are passed between nodes. ROS 2 provides a rich set of built-in message types and allows users to define custom message types.

The publisher-subscriber communication pattern is asynchronous and loosely coupled. Publishers send messages to topics without knowledge of which subscribers will receive them, and subscribers receive messages from topics without knowledge of which publishers sent them.

### Services

Services provide synchronous request/response communication between nodes. A service client sends a request to a service server, which processes the request and returns a response. This pattern is useful for operations that require immediate responses or when a node needs to request specific information from another node.

### Actions

Actions are a more advanced communication pattern that provides asynchronous goal-oriented communication. They are designed for long-running tasks that might take a significant amount of time to complete. Actions include feedback mechanisms and the ability to cancel ongoing operations.

## Creating ROS 2 Nodes with rclpy

rclpy is the Python client library for ROS 2. It provides a Python API for creating ROS 2 nodes, publishing and subscribing to topics, providing and using services, and working with actions.

Here's a basic example of a ROS 2 publisher node:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

And here's a corresponding subscriber:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalSubscriber(Node):
    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    minimal_subscriber = MinimalSubscriber()
    rclpy.spin(minimal_subscriber)
    minimal_subscriber.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Quality of Service (QoS) Settings

ROS 2 provides Quality of Service (QoS) settings that allow fine-tuning of communication behavior. QoS settings include:

- **Reliability**: Whether messages are delivered reliably or best-effort
- **Durability**: Whether late-joining subscribers receive old messages
- **History**: How many messages to store for late-joining subscribers
- **Deadline**: Maximum time between messages
- **Liveliness**: How to detect if a publisher is still alive

These settings are crucial for humanoid robotics applications where different types of data have different requirements for reliability and timing.

## Lifecycle Nodes

ROS 2 introduces lifecycle nodes, which provide a more structured approach to node management. Lifecycle nodes have well-defined states (unconfigured, inactive, active, finalized) and transitions between these states. This is particularly useful for complex humanoid robots where different subsystems need to be initialized, configured, and activated in a specific order.

## Package Management

ROS 2 uses packages to organize code, data, and other resources. A package contains all the necessary files for a specific functionality. Packages are organized in workspaces, which are directories containing multiple packages.

The package manifest file (package.xml) contains metadata about the package, including dependencies, maintainers, and licenses. The CMakeLists.txt file (for C++ packages) or setup.py (for Python packages) contains build instructions.

## Conclusion

ROS 2 middleware provides a robust foundation for developing complex robotic systems. Understanding its architecture, communication patterns, and client libraries is essential for creating effective humanoid robotics applications. The next chapter will focus on creating and working with URDF files to describe robot models.

## References and Citations

[1] Lütkebohle, I., et al. "The Robot Operating System 2 (ROS 2): Towards Real-Time and Security." *Proceedings of the 2018 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)*. IEEE, 2018.

[2] Faust, A., et al. "ROS 2 for autonomous vehicles: An analysis of architectural changes and performance improvements." *2019 International Conference on Robotics and Automation (ICRA)*. IEEE, 2019.

[3] Quigley, M., et al. "ROS: an open-source Robot Operating System." *ICRA workshop on open source software*. Vol. 3. No. 3.2. 2009.

[4] DDS (Data Distribution Service) for Real-Time Systems. *Object Management Group*. Available: https://www.omg.org/spec/DDS/ [Accessed: Dec. 16, 2025].

## Exercises

1. Create a simple ROS 2 publisher and subscriber pair that exchanges custom message types
2. Implement a service server that calculates the distance between two points
3. Experiment with different QoS settings and observe their effects on communication