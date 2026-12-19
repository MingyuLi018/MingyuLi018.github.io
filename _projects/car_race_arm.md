---
layout: page
title: Precision Grasping with 2D Camera and Embedded System
title_zh: 二维相机与嵌入式系统限定下的机械臂精准抓取
description_en: "A five-axis arm uses a single camera to find and stack Tower of Hanoi disks. The system achieved ≥98% grasp success and ±0.5 mm positioning accuracy on this task."
description_zh: "五自由度机械臂利用单目图像识别汉诺塔圆盘的大小和位置。在该任务中抓取成功率 ≥98%，定位精度为 ±0.5 mm。"
img: assets/img/car_race_arm.jpg
importance: 3
category: engineering
gallery_key: robotic-arm
date_label: "2024.12 – 2026.03"

details_en: |
  At Tongji’s Intelligent Vehicle Lab, I modeled and assembled a five-axis arm for the Tower of Hanoi puzzle. A Jetson board processes the camera image to locate disks and estimate their sizes. The arm uses lead screws and a rack drive for positioning, magnetic sensors for calibration, and a vacuum cup to lift each disk.

  We tested the system more than 100 times. The reported grasp and positioning figures apply to this disk-handling task.
details_zh: |
  在同济大学智能车实验室，我参与了汉诺塔机械臂的建模、装配与调试。Jetson 处理相机画面，识别圆盘大小和位置。机械臂采用丝杆和齿条定位，配合磁传感器标定，以真空吸盘抓取圆盘。项目累计测试超过 100 次，抓取与定位指标仅对应这项任务。

contributions_en:
  - "Built and assembled the 5-DOF robotic arm hardware, including end-effector retrofit from mechanical gripper to vacuum suction cup and sensor integration (magnetic encoder + magnetic scale on Z/X axes)"
  - "Created full 3D models of the arm structure and joint assemblies, providing the geometric basis for kinematic design and hardware layout"
  - "Deployed the complete vision-servo algorithm pipeline onto the Jetson embedded board, performing lightweight optimization for millisecond-level real-time response within embedded memory and compute constraints"
  - "Validated end-to-end system performance through repeated grasping trials, confirming ≥98% success rate and ±0.5 mm positioning accuracy"

contributions_zh:
  - "负责五自由度机械臂的硬件搭建与组装，包括末端执行器由机械夹爪改型为真空吸盘、Z/X 轴磁敏传感器与磁栅尺的集成安装"
  - "完成机械臂本体与关节组件的完整三维建模，为运动学设计与硬件布局提供几何基础"
  - "将完整视觉伺服算法流水线部署至 Jetson 嵌入式板，进行轻量化优化，在有限算力与内存约束下实现毫秒级实时响应"
  - "通过多轮抓取循环测试完成端到端系统验证，确认 ≥98% 抓取成功率与 ±0.5 mm 定位精度"
---
