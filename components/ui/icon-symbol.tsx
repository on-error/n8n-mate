// Fallback for using MaterialIcons and AntDesign on Android and web.

import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type MaterialIconName = ComponentProps<typeof MaterialIcons>['name'];
type AntDesignIconName = ComponentProps<typeof AntDesign>['name'];

type IconMappingEntry =
  | { type: 'material'; name: MaterialIconName }
  | { type: 'antdesign'; name: AntDesignIconName };

type IconMapping = Record<string, IconMappingEntry>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons or AntDesign mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see AntDesign Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING: IconMapping = {
  'house.fill': { type: 'material', name: 'home' },
  'paperplane.fill': { type: 'material', name: 'send' },
  'chevron.left.forwardslash.chevron.right': { type: 'material', name: 'code' },
  'chevron.right': { type: 'material', name: 'chevron-right' },
  'envelope': { type: 'material', name: 'mail' },
  'arrow.right': { type: 'material', name: 'arrow-forward' },
  'lock.fill': { type: 'material', name: 'lock' },
  'server.rack': { type: 'material', name: 'dns' },
  'lock': { type: 'antdesign', name: 'lock' },
  'unlock': { type: 'antdesign', name: 'unlock' },
  'play': { type: 'material', name: 'play-arrow' },
  'refresh': { type: 'material', name: 'refresh' },
  'info': { type: 'material', name: 'info-outline' },
  'folder': { type: 'material', name: 'folder-open' },
};

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons or AntDesign on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons or AntDesign.
 */
export function IconSymbol({
  type = 'material',
  name,
  size = 24,
  color,
  style,
}: {
  type?: 'material' | 'antdesign';
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  const iconMapping = MAPPING[name];
  
  if (!iconMapping) {
    // Fallback to MaterialIcons if mapping not found
    return <MaterialIcons color={color} size={size} name="help-outline" style={style} />;
  }

  if (iconMapping.type === 'antdesign') {
    return <AntDesign color={color} size={size} name={iconMapping.name} style={style} />;
  }

  return <MaterialIcons color={color} size={size} name={iconMapping.name} style={style} />;
}
