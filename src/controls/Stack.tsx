import {type ReactNode} from 'react';
import {type StyleProp, View, type ViewProps, type ViewStyle} from 'react-native';

interface Props {
  children?: ReactNode;
  row?: boolean;
  center?: boolean;
  centerJustify?: boolean;
  spacing?: number;
  fullWidth?: boolean;
  flex?: number;
  style?: StyleProp<ViewStyle>;
  padding?: number;
  paddingLeft?: number;
  paddingRight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
}

export const Stack = ({
  children,
  row,
  center,
  centerJustify,
  spacing = 0,
  fullWidth,
  flex,
  padding,
  paddingLeft,
  paddingRight,
  paddingTop,
  paddingBottom,
  paddingHorizontal,
  paddingVertical,
  style: initStyle,
}: Props) => {
  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const style = useMemo<ViewProps['style']>(() => {
    const newStyle: ViewStyle = {
      flexDirection: row ? 'row' : 'column',
      alignItems: center ? 'center' : undefined,
      justifyContent: centerJustify ? 'center' : undefined,
      gap: spacing || undefined,
      width: fullWidth ? '100%' : undefined,
      flex,
      padding,
      paddingHorizontal,
      paddingVertical,
      paddingLeft,
      paddingRight,
      paddingTop,
      paddingBottom,
    };

    return [newStyle, initStyle];
  }, [
    center,
    centerJustify,
    flex,
    fullWidth,
    initStyle,
    padding,
    paddingBottom,
    paddingHorizontal,
    paddingLeft,
    paddingRight,
    paddingTop,
    paddingVertical,
    row,
    spacing,
  ]);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return <View style={style}>{children}</View>;
};
