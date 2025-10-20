import React, { useEffect, useImperativeHandle, useState } from "react";
import {
  LayoutChangeEvent,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

export interface TooltipHandle {
  show: () => void;
  hide: () => void;
  toggle: () => void;
}

export interface TooltipAnchorHandle {
  setElement: (element: any) => void;
}

interface TooltipProps {
  controlRef: React.RefObject<TooltipHandle | null>;
  anchorRef: React.RefObject<TooltipAnchorHandle | null>;
  content: React.ReactNode;
  arrowSize?: number;
  backgroundColor?: string;
  contentPadding?: number;
}

export const Tooltip: React.FC<TooltipProps> = ({
  controlRef,
  anchorRef,
  content,
  arrowSize = 10,
  backgroundColor = "white",
  contentPadding = 16,
}) => {
  const [visible, setVisible] = useState(false);
  const [anchorElement, setAnchorElement] = useState<any>(null);
  const [anchorLayout, setAnchorLayout] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const [contentWidth, setContentWidth] = useState(0);

  // 动画值
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.3);
  const translateY = useSharedValue(-20);

  // 使用 useImperativeHandle 暴露控制方法
  useImperativeHandle(
    controlRef,
    () => ({
      show: () => setVisible(true),
      hide: () => setVisible(false),
      toggle: () => setVisible((v) => !v),
    }),
    []
  );

  // 使用 useImperativeHandle 暴露锚点设置方法
  useImperativeHandle(
    anchorRef,
    () => ({
      setElement: (element: any) => setAnchorElement(element),
    }),
    []
  );

  // 监听锚点元素变化，获取其位置
  useEffect(() => {
    if (anchorElement) {
      // 延迟测量，确保元素已经渲染完成
      const timer = setTimeout(() => {
        anchorElement.measure(
          (
            _x: number,
            _y: number,
            width: number,
            height: number,
            pageX: number,
            pageY: number
          ) => {
            setAnchorLayout({
              x: pageX,
              y: pageY,
              width,
              height,
            });
          }
        );
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [anchorElement]);

  useEffect(() => {
    if (visible) {
      // 弹出动画 - 轻快但流畅
      opacity.value = withTiming(1, {
        duration: 180,
        easing: Easing.out(Easing.cubic),
      });
      scale.value = withSpring(1, {
        damping: 18,
        stiffness: 250,
        mass: 0.6,
      });
      translateY.value = withSpring(0, {
        damping: 18,
        stiffness: 250,
        mass: 0.6,
      });
    } else {
      // 消失动画 - 快速但顺滑
      opacity.value = withTiming(0, {
        duration: 140,
        easing: Easing.in(Easing.cubic),
      });
      scale.value = withTiming(0.85, {
        duration: 140,
        easing: Easing.in(Easing.cubic),
      });
      translateY.value = withTiming(-8, {
        duration: 140,
        easing: Easing.in(Easing.cubic),
      });
    }
  }, [visible]);

  // 内容动画样式
  const contentAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }, { translateY: translateY.value }],
    };
  });

  const handleContentLayout = (event: LayoutChangeEvent) => {
    setContentWidth(event.nativeEvent.layout.width);
  };

  // 计算 tooltip 位置，使其在目标组件下方居中
  const getTooltipPosition = () => {
    if (!anchorLayout) return {};

    return {
      top: anchorLayout.y + anchorLayout.height + 8, // 距离目标组件下方 8px
      left: anchorLayout.x + anchorLayout.width / 2 - contentWidth / 2, // 水平居中
    };
  };

  const handleClose = () => {
    setVisible(false);
  };

  // 即使不可见也渲染 Modal，只是不显示，这样可以提前准备好位置信息
  return (
    <Modal visible={visible && !!anchorLayout} transparent animationType="none">
      <View style={styles.modalContainer} pointerEvents="box-none">
        {anchorLayout && (
          <Animated.View
            style={[
              styles.popoverContainer,
              getTooltipPosition(),
              contentAnimatedStyle,
            ]}
            onLayout={handleContentLayout}
            pointerEvents="box-none"
          >
            {/* 内容框 */}
            <View
              style={[
                styles.contentBox,
                {
                  backgroundColor,
                  padding: contentPadding,
                  marginTop: arrowSize,
                },
              ]}
              pointerEvents="auto"
            >
              {/* 关闭按钮 */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleClose}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>

              {content}
            </View>

            {/* 三角形箭头 - 放在内容框之后，使用绝对定位覆盖在上面 */}
            <View
              style={[
                styles.arrow,
                {
                  borderBottomColor: backgroundColor,
                  borderLeftWidth: arrowSize,
                  borderRightWidth: arrowSize,
                  borderBottomWidth: arrowSize,
                  left: contentWidth / 2 - arrowSize,
                  top: 0,
                },
              ]}
            />
          </Animated.View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
  },
  popoverContainer: {
    position: "absolute",
    alignItems: "flex-start",
  },
  arrow: {
    position: "absolute",
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  contentBox: {
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
    minWidth: 120,
  },
  closeButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  closeText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#666",
  },
});
