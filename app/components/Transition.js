"use client"
import { useRouter } from 'next/router';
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
  const router = useRouter();

  return (
    <Fragment>
      {routes.map((route) => (
        <ReactTransition
          key={route}
          in={router.asPath === route}
          timeout={timeout}
          unmountOnExit
          onEnter={(node) => {
            gsap.set(node, getAnimationStyles('entering'));
          }}
          onEntering={(node) => {
            // Animate in
            gsap.to(node, {
              duration: timeout / 1000,
              ...getAnimationStyles('entered'),
              ease: 'power2.out',
            });
          }}
          onExit={(node) => {
            // Animate out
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