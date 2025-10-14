import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
    rules: {
      'import/no-unresolved': 0,
      'no-console': 'off',
      'no-undefined': 'off', // undefined 선언시에 경로를 띄워줄지
      'no-shadow': 'off', // 내부, 외부에 같은 이름을 가진 변수명
      'max-nested-callbacks': ['error', 5],
      'react-hooks/rules-of-hooks': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react/jsx-filename-extension': [1, { extensions: ['.tsx'] }],
      'eslint-plugin-import/order': 'off',
      '@next/next/no-img-element': 'off',
      /* ✅ any 허용 설정 */
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/ban-types': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
];

export default eslintConfig;
