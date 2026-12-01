import React from 'react';
import { Link } from 'react-router-dom';
// import {  }

const Footer = () => {
  return (
    <>
      <div className="w-full bg-secondary-dark px-4 py-10 sm:px-6">
        <div className="lg:max-w-screen-lg mx-auto">
          <div className="flex justify-between flex-col md:flex-row md:justify-center gap-y-4">
            <div className="w-full px-4 text-center text-white md:w-[33%] md:px-6 md:text-end">
              <h3 className="font-bold text-2xl mb-3.5">Quick Links</h3>
              <div className="flex decoration-white flex-col text-sm gap-y-2">
                <Link className="no-underline hover:underline" to={'/tentang'}>
                  <p>Tentang</p>
                </Link>
                <Link className="no-underline hover:underline" to={'/pengurus'}>
                  <p>Pengurus</p>
                </Link>
                <Link className="no-underline hover:underline" to={'/artikel'}>
                  <p>Artikel</p>
                </Link>
              </div>
            </div>
            <div className="flex w-full flex-col items-center gap-y-3 py-6 md:w-[33%]">
              <img src="blug-white.svg" alt="blug-white" className="w-2/3" />
              <div className="flex gap-x-1.5">
                <a
                  href="https://www.instagram.com/batamlinux/"
                  target="_blank"
                  className="p-1.5 bg-primary rounded-sm"
                >
                  <img
                    src="/icon/ic_instagram.svg"
                    alt="instagram"
                    className="w-4 h-4"
                  />
                </a>
                <a
                  href="https://www.youtube.com/@batamlinux9734"
                  target="_blank"
                  className="p-1.5 bg-primary rounded-sm"
                >
                  <img
                    src="/icon/ic_youtube.svg"
                    alt="youtube"
                    className="w-4 h-4"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/in/linux-group/"
                  target="_blank"
                  className="p-1.5 bg-primary rounded-sm"
                >
                  <img
                    src="/icon/ic_linkedin.svg"
                    alt="linkedin"
                    className="w-4 h-4"
                  />
                </a>
                <a
                  href="https://web.facebook.com/batamlinux/"
                  target="_blank"
                  className="p-1.5 bg-primary rounded-sm"
                >
                  <img
                    src="/icon/ic_facebook.svg"
                    alt="facebook"
                    className="w-4 h-4"
                  />
                </a>
                <a
                  href="mailto:intiblug@gmail.com"
                  target="_blank"
                  className="p-1.5 bg-primary rounded-sm"
                >
                  <img
                    src="/icon/ic_email.svg"
                    alt="email"
                    className="w-4 h-4"
                  />
                </a>
                <a
                  href="https://www.tiktok.com/@batamlinuxusergroup"
                  target="_blank"
                  className="p-1.5 bg-primary rounded-sm"
                >
                  <img
                    src="/icon/ic_tiktok.svg"
                    alt="tiktok"
                    className="w-4 h-4"
                  />
                </a>
              </div>
            </div>
            <div className="w-full px-2 text-center text-white md:w-[33%] md:px-6 md:text-start">
              <h3 className="font-bold text-2xl mb-3.5">Contact Us</h3>
              <div className="flex flex-col text-sm gap-y-2 justify-center md:justify-start">
                <div className="flex items-start justify-center gap-x-3 md:justify-start">
                  <img src="/icon/ic_call.svg" alt="call" />
                  <p>
                    {' '}
                    <a
                      href="https://wa.me/6282387593452"
                      className="no-underline hover:underline"
                    >
                      0823-8759-3452
                    </a>{' '}
                    | Terra - Sekretaris 1
                  </p>
                </div>
                <div className="flex items-start justify-center gap-x-3 md:justify-start">
                  <img src="/icon/ic_call.svg" alt="call" />
                  <p>
                    {' '}
                    <a
                      href="https://wa.me/62822-8589-8311"
                      className="no-underline hover:underline"
                    >
                        0822-8589-8311
                    </a>{' '}
                    | Tara - Sekretaris 2
                  </p>
                </div>
                <div className="flex items-start justify-center gap-x-3 md:justify-start">
                  <img src="/icon/ic_email_white.svg" alt="email" />
                  <a
                    href="mailto:intiblug@gmail.com"
                    className="no-underline hover:underline"
                  >
                    {' '}
                    intiblug@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
          <hr className="border-2 border-primary rounded-full mt-5" />
          <p className="font-normal text-xs text-white text-center mt-4">
            Copyright © 2026 BATAM LINUX USER GROUP - All Rights Reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
