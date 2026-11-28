import React from 'react';
import { Image, type ImageContentFit, type ImageProps } from 'expo-image';
import type { ImageResizeMode, ImageSourcePropType } from 'react-native';

export interface SpotImageProps extends Omit<ImageProps, 'contentFit' | 'resizeMode' | 'source'> {
  source?: ImageProps['source'] | ImageSourcePropType;
  contentFit?: ImageContentFit;
  /** Legacy RN resizeMode alias mapped seamlessly to expo-image contentFit */
  resizeMode?: ImageResizeMode;
}

function mapResizeMode(resizeMode?: ImageResizeMode): ImageContentFit {
  switch (resizeMode) {
    case 'contain':
      return 'contain';
    case 'stretch':
      return 'fill';
    case 'center':
      return 'none';
    case 'repeat':
    case 'cover':
    default:
      return 'cover';
  }
}

/**
 * SPOT 2.1 Disk-Cached Image primitive (P3-04).
 * Wraps `expo-image` with `memory-disk` caching and a crisp 150ms crossfade.
 */
export function SpotImage({
  source,
  contentFit,
  resizeMode,
  cachePolicy = 'memory-disk',
  transition = 150,
  ...rest
}: SpotImageProps) {
  return (
    <Image
      {...rest}
      source={source as ImageProps['source']}
      contentFit={contentFit ?? mapResizeMode(resizeMode)}
      cachePolicy={cachePolicy}
      transition={transition}
    />
  );
}
