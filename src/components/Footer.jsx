import React from 'react'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {

  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-black border-t border-gray-500 '>
      <div className='max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          {/* Top Section */}
          <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hakkında</h3>
            <ul className=''>
              <li>
                <a href='#' className='text-gray-400 hover:text-white transition-colors text-sm'>Hakkımızda</a>
              </li>
              <li>
                <a href='#' className='text-gray-400 hover:text-white transition-colors text-sm'>Kariyer</a>
              </li>
              <li>
                <a href='#' className='text-gray-400 hover:text-white transition-colors text-sm'>Haberler</a>
              </li>
            </ul>
          </div>
          
          {/* Help */}
           <div>
            <h3 className="text-white font-semibold mb-4">Yardım</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  SSS
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Yardım Merkezi
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  İletişim
                </a>
              </li>
            </ul>
          </div>


          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Yasal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Gizlilik
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Kullanım Şartları
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Çerez Tercihleri
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Sosyal Medya</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={24} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={24} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Email"
              >
                <FiMail size={24} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-950 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Netflix Clone. Tüm hakları saklıdır.
            </p>
            <p className="text-gray-400 text-sm">
              Bu proje{' '}
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                TMDB API
              </a>{' '}
              kullanmaktadır.
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer