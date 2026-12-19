---
layout: page
title: Head-Mounted Stereo for Hand Depth Estimation
title_zh: 头戴式双目手部深度估计
short_title: Stereo hand depth
short_zh: 双目手部深度估计
tag: Undergraduate thesis · Ongoing
tag_zh: 本科毕业设计 · 在研
summary: Measuring hand depth from a head-mounted stereo pair, with a focus on fingers that occlude each other.
summary_zh: 从第一视角的双目画面中估计手部深度，重点研究手指相互遮挡时的匹配问题。
description_en: "My undergraduate thesis at Tongji University explores how to estimate depth around the fingers when a point is visible to one camera but hidden from the other."
description_zh: "我的本科毕设研究头戴式双目相机的手部测深。手指交叠时，有些点只能在一台相机中看到，如何判断哪些深度仍然可信？"
img: assets/img/stereo-hand.svg
featured: true
importance: 1.25
category: research
date_label: "Sep 2026 – Present"
details_en: |
  Two cameras 60 mm apart see the same hand from slightly different angles. When one finger crosses another, the two views may no longer share the same fingertip or contour. I am studying where a stereo matcher can estimate depth reliably and when it should leave a point unmeasured.

  I built a two-camera capture and replay pipeline on an RK3588S and completed an initial calibration. I am checking the alignment on held-out image pairs and investigating differences in corner detection between the cameras. I have tested local matching on synthetic occlusions. Real-hand depth accuracy and synchronization during motion are still under evaluation.

  The illustration shows the geometry of the setup. The hand model is schematic.
details_zh: |
  头戴装置上的两台相机相距 60 毫米。手指交叉时，一侧能看见的指尖或轮廓，可能在另一侧被完全遮住。我希望区分哪些点可以可靠测深，哪些点应当留空。

  我在 RK3588S 上完成了双路采集和回放，做了第一轮标定，正在用留出的图像对复核校正效果，并排查两台相机角点识别的差异。局部匹配已做合成遮挡测试，真实手部测深精度和运动时的同步性仍在验证。配图为原理示意。
---
