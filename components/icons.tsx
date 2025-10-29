
import React from 'react';
import { AspectRatio } from '../types';

interface IconProps extends React.SVGProps<SVGSVGElement> {}

export const SparklesIcon: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.846.813l2.846-.813a.75.75 0 01.886.886l-.813 2.846a3.75 3.75 0 00.813 2.846l2.846.813a.75.75 0 01-.886.886l-2.846-.813a3.75 3.75 0 00-2.846.813l-.813 2.846a.75.75 0 01-.886-.886l.813-2.846a3.75 3.75 0 00-.813-2.846l-2.846-.813a.75.75 0 01.886-.886l2.846.813a3.75 3.75 0 002.846-.813l.813-2.846A.75.75 0 019 4.5zM12 18a.75.75 0 01.721.544l.27 1.052a3.75 3.75 0 004.994 2.164l1.052-.27a.75.75 0 01.886.886l-.27 1.052a3.75 3.75 0 002.164 4.994l1.052.27a.75.75 0 01-.886.886l-1.052-.27a3.75 3.75 0 00-4.994 2.164l-.27 1.052a.75.75 0 01-.886-.886l.27-1.052a3.75 3.75 0 00-2.164-4.994l-1.052.27a.75.75 0 01-.886-.886l1.052-.27a3.75 3.75 0 004.994-2.164l.27-1.052A.75.75 0 0112 18z"
      clipRule="evenodd"
    />
  </svg>
);

export const ImageIcon: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
    />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
    />
  </svg>
);

export const ErrorIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
);

interface AspectRatioIconProps extends IconProps {
    ratio: AspectRatio;
}

export const AspectRatioIcon: React.FC<AspectRatioIconProps> = ({ ratio, ...props }) => {
    let width = 16;
    let height = 16;

    switch (ratio) {
        case '1:1':
            width = 16; height = 16; break;
        case '16:9':
            width = 20; height = 11.25; break;
        case '9:16':
            width = 9; height = 16; break;
        case '4:3':
            width = 18; height = 13.5; break;
        case '3:4':
            width = 12; height = 16; break;
    }

    return (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
            <rect x={(24-width)/2} y={(24-height)/2} width={width} height={height} rx="2" />
        </svg>
    );
};
