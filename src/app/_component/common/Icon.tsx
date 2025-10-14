import classNames from 'classnames';
import Image from 'next/image';
import { DetailedHTMLProps, ImgHTMLAttributes } from 'react';

export interface IIcon {
  title: string;
  style?: DetailedHTMLProps<ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>;
  onClick?: (e: any) => void;
  size?: number;
  className?: any;
}

export const Icon = ({ title, style, onClick, size = 24, className }: IIcon) => {
  return (
    <Image
      className={classNames(onClick && 'cursor-pointer', 'h-auto aspect-square', className)}
      src={`/icon/${title}.svg`}
      alt={`${title}아이콘`}
      style={style}
      onClick={onClick}
      width={size}
      height={size}
    />
  );
};
