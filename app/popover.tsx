import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Tooltip, TooltipHandle, TooltipAnchorHandle } from "./components/Tooltip";

// 示例用法
export default function PopoverExample() {
  // 第一个 tooltip 的 refs
  const tooltip1ControlRef = useRef<TooltipHandle>(null);
  const tooltip1AnchorRef = useRef<TooltipAnchorHandle>(null);

  // 第二个 tooltip 的 refs
  const tooltip2ControlRef = useRef<TooltipHandle>(null);
  const tooltip2AnchorRef = useRef<TooltipAnchorHandle>(null);

  const handleButton1Ref = (element: any) => {
    if (element && tooltip1AnchorRef.current) {
      tooltip1AnchorRef.current.setElement(element);
    }
  };

  const handleButton2Ref = (element: any) => {
    if (element && tooltip2AnchorRef.current) {
      tooltip2AnchorRef.current.setElement(element);
    }
  };

  return (
    <View style={styles.exampleContainer}>
      <Text style={styles.title}>Tooltip 组件示例</Text>

      {/* 先渲染 Tooltip 组件，确保 ref 已经设置 */}
      <Tooltip
        controlRef={tooltip1ControlRef}
        anchorRef={tooltip1AnchorRef}
        content={
          <View style={{ maxWidth: 180 }}>
            <Text style={styles.popoverTitle}>提示信息</Text>
            <Text style={styles.popoverText}>
              这是一个 tooltip 受控组件，显示在目标组件的底部，内容框顶部中间有三角形指示器。
            </Text>
          </View>
        }
      />

      <Tooltip
        controlRef={tooltip2ControlRef}
        anchorRef={tooltip2AnchorRef}
        content={
          <View style={{ maxWidth: 160 }}>
            <Text style={[styles.popoverTitle, { color: "#fff" }]}>自定义样式</Text>
            <Text style={[styles.popoverText, { color: "#fff" }]}>
              可以自定义背景色、内边距和箭头大小。
            </Text>
          </View>
        }
        backgroundColor="#333"
        arrowSize={12}
        contentPadding={20}
      />

      {/* 第一个 Tooltip 按钮 */}
      <TouchableOpacity
        ref={handleButton1Ref}
        style={styles.button}
        onPress={() => tooltip1ControlRef.current?.toggle()}
      >
        <Text style={styles.buttonText}>显示 Tooltip 1</Text>
      </TouchableOpacity>

      <View style={styles.spacer} />

      {/* 第二个 Tooltip 按钮 */}
      <TouchableOpacity
        ref={handleButton2Ref}
        style={[styles.button, styles.secondaryButton]}
        onPress={() => tooltip2ControlRef.current?.toggle()}
      >
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>
          显示 Tooltip 2
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  exampleContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 40,
    color: "#333",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#333",
  },
  secondaryButtonText: {
    color: "white",
  },
  spacer: {
    height: 30,
  },
  popoverTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
    paddingRight: 20,
  },
  popoverText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#666",
  },
});
