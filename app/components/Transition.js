"use client"
import { usePathname } from 'next/navigation'; 
import { Fragment } from 'react';
import { Transition as ReactTransition } from 'react-transition-group';
import { gsap } from 'gsap';

const routes = ['/', '/about', '/contact'];

const timeout = 500;

const getAnimationStyles = (state) => {
  switch (state) {
    case 'entering':
      return { opacity: 0 };
    case 'entered':
      return { opacity: 1 };
    case 'exiting':
      return { opacity: 0 };
    case 'exited':
    default:
      return { opacity: 0 };
  }
};

export default function Transition({ children }) {
  const pathname = usePathname(); 

  return (
    <Fragment>
      {routes.map((route) => (
        <ReactTransition
          key={route}
          in={pathname === route} 
          timeout={timeout}
          unmountOnExit
          onEnter={(node) => {
            gsap.set(node, getAnimationStyles('entering'));
          }}
          onEntering={(node) => {
            gsap.to(node, {
              duration: timeout / 1000,
              ...getAnimationStyles('entered'),
              ease: 'power2.out',
            });
          }}
          onExit={(node) => {
            gsap.to(node, {
              duration: timeout / 1000,
              ...getAnimationStyles('exiting'),
              ease: 'power2.in',
            });
          }}
        >
          <div style={{ position: 'absolute', width: '100%' }}>{children}</div>
        </ReactTransition>
      ))}
    </Fragment>
  );
}
