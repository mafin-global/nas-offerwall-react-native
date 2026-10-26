import React from 'react';
import {View, type ViewProps, type ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

interface Props {
  children?: React.ReactNode;
  center?: boolean;
  padding?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  absoluteFill?: boolean;
  backgroundColor?: ViewStyle['backgroundColor'];
  safeAreaEdges?: Array<'top' | 'bottom' | 'left' | 'right'>;
}

export const Container = ({
  children,
  center,
  padding,
  paddingHorizontal,
  paddingVertical,
  absoluteFill,
  backgroundColor,
  safeAreaEdges,
}: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const safeAreaInsets = useSafeAreaInsets();

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const style = useMemo<ViewProps['style']>(() => {
    return {
      ...(absoluteFill
        ? {position: 'absolute', top: 0, left: 0, right: 0, bottom: 0}
        : {flex: 1}),
      ...(center ? {justifyContent: 'center', alignItems: 'center'} : {}),
      padding,
      paddingHorizontal,
      paddingVertical,
      backgroundColor,
      ...(safeAreaEdges?.includes('top')
        ? {paddingTop: safeAreaInsets.top + (paddingVertical || padding || 0)}
        : {}),
      ...(safeAreaEdges?.includes('bottom')
        ? {paddingBottom: safeAreaInsets.bottom + (paddingVertical || padding || 0)}
        : {}),
      ...(safeAreaEdges?.includes('left')
        ? {paddingLeft: safeAreaInsets.left + (paddingHorizontal || padding || 0)}
        : {}),
      ...(safeAreaEdges?.includes('right')
        ? {paddingRight: safeAreaInsets.right + (paddingHorizontal || padding || 0)}
        : {}),
    };
  }, [
    absoluteFill,
    backgroundColor,
    center,
    padding,
    paddingHorizontal,
    paddingVertical,
    safeAreaEdges,
    safeAreaInsets.bottom,
    safeAreaInsets.left,
    safeAreaInsets.right,
    safeAreaInsets.top,
  ]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return <View style={style}>{children}</View>;
};
