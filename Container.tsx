import Animated, { Keyframe } from 'react-native-reanimated';
import { View } from 'react-native';
import { useMemo } from 'react';
import { ValidKeyframeProps } from 'react-native-reanimated/lib/typescript/commonTypes';

function Container({children, turnOpacityOn}: {children: React.ReactNode, turnOpacityOn: boolean}) {
  const Entering = useMemo(() => {
    const keyframe: ValidKeyframeProps = {
      from: {transform: [{translateY: '100%'}]},
      to: {
        transform: [{translateY: '0%'}],
      },
    };
    if (turnOpacityOn) {
      keyframe.from.opacity = 1;
      keyframe.to.opacity = 1;
    }

    const AnimationIn = new Keyframe(keyframe);
    return AnimationIn.duration(300);
  }, [turnOpacityOn]);

  const Exiting = useMemo(() => {
    const AnimationOut = new Keyframe({
      from: {transform: [{translateY: '0%'}]},
      to: {
        transform: [{translateY: '100%'}],
      },
    });

    return AnimationOut.duration(200);
  }, []);

  return (
    <View>
        <Animated.View
          entering={Entering}
          exiting={Exiting}
        >
          {children}
        </Animated.View>
    </View>
  );
}

Container.displayName = 'ModalContainer';

export default Container;
