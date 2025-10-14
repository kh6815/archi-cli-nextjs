import classNames from 'classnames';
import Image from 'next/image';

export type variantType =
  | 'defaultOutlineLight'
  | 'defaultOutline'
  | 'defaultOutlineBold'
  | 'secondary'
  | 'primaryFill'
  | 'primaryOutline';

export type sizeType = 'sm' | 'md' | 'lg' | 'exlg' | 'ex2lg' | 'fit' | 'full';

export interface IButton {
  type?: 'button' | 'reset' | 'submit';
  label: string;
  variant: variantType;
  size: sizeType;
  disabled?: boolean;
  iconUrl?: string;
  onClick?: (e?: any) => void;
  isSelected?: boolean;
  className?: string;
  autoFocus?: boolean;
}

const Button = ({
  type = 'button',
  label,
  variant,
  size,
  disabled = false,
  iconUrl = '',
  onClick,
  isSelected = false,
  className,
  autoFocus = false,
}: IButton) => {
  return (
    <button
      type={type}
      className={classNames(
        CommonConfig,
        SizeConfig[size],
        disabled ? DisabledConfig[variant] : VariantConfig[variant],
        iconUrl && 'flex items-center align-middle gap-2',
        isSelected && SelectedConfig[variant],
        className
      )}
      disabled={disabled}
      onClick={onClick}
      autoFocus={autoFocus}
    >
      {iconUrl && <Image src={iconUrl} alt="버튼 아이콘" width={24} height={24} />}
      {label}
    </button>
  );
};

export default Button;

const CommonConfig = 'text-sm rounded border-[1px]';

const SizeConfig = {
  sm: 'w-[65px] h-[25px]',
  md: 'w-[65px] h-[40px]',
  lg: 'w-[100px] h-[48px]',
  exlg: 'w-[160px] h-[40px]',
  ex2lg: 'w-[300px] h-[40px]',
  fit: 'h-[40px] px-2',
  full: 'w-full !w-[260px] h-[48px]',
};

const VariantConfig = {
  defaultOutlineLight:
    'border-grayDB bg-white hover:shadow-black hover:shadow-[0_0_0_1px_rgba(0,0,0,0.1)] hover:font-bold',
  defaultOutline:
    'text-blue-primary border-gray70 bg-white hover:shadow-black hover:shadow-[0_0_0_1px_rgba(0,0,0,0.1)] hover:font-bold',
  defaultOutlineBold: 'border-2 border-black bg-white font-bold hover:bg-black hover:text-white',
  secondary: 'text-white border-gray50 bg-gray50 font-bold hover:border-black hover:bg-black',
  primaryFill: 'border-blue-primary bg-blue-primary text-white font-bold hover:border-brand2 hover:bg-brand2',
  primaryOutline: 'border-blue-primary bg-white text-blue-primary font-medium hover:bg-blue-primary hover:text-white',
};

const DisabledConfig = {
  defaultOutlineLight: 'bg-grayF1 border-grayDB text-grayBF cursor-not-allowed',
  defaultOutline: 'bg-grayF1 border-grayDB text-grayBF cursor-not-allowed',
  defaultOutlineBold: 'bg-white border-grayBF border-2 font-bold text-grayBF cursor-not-allowed',
  secondary: 'bg-grayBF border-grayBF font-bold text-white cursor-not-allowed',
  primaryFill: 'bg-grayBF border-grayBF font-bold text-white cursor-not-allowed',
  primaryOutline: 'bg-white border-grayBF border-1 font-medium text-grayBF cursor-not-allowed',
};

const SelectedConfig = {
  defaultOutlineLight:
    'border-grayDB bg-white shadow-black shadow-[0_0_0_1px_rgba(0,0,0,0.1)] font-bold cursor-default',
  defaultOutline: 'border-gray70 bg-white shadow-black shadow-[0_0_0_1px_rgba(0,0,0,0.1)] font-bold cursor-default',
  defaultOutlineBold: 'border-2 border-black bg-white font-bold bg-black text-white cursor-default',
  secondary: 'text-white border-gray50 bg-gray50 font-bold border-black bg-black cursor-default',
  primaryFill: 'border-blue-primary bg-blue-primary text-white font-bold border-brand2 bg-brand2 cursor-default',
  primaryOutline:
    'border-blue-primary bg-white text-blue-primary font-medium bg-blue-primary text-white cursor-default',
};
