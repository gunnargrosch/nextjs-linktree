import { FaGithub, FaLinkedinIn, FaGlobe, FaFileAlt } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { HiOutlinePencilAlt } from 'react-icons/hi'

// Optional: replace null with a URL to use a photo instead of initials
export const avatarImage = null

const links = [
  { icon: FaGlobe,            label: 'Portfolio',   href: '#', description: 'My projects and work' },
  { icon: FaLinkedinIn,       label: 'LinkedIn',    href: '#', description: 'Connect with me professionally' },
  { icon: FaGithub,           label: 'GitHub',      href: '#', description: 'My open source projects' },
  { icon: HiOutlinePencilAlt, label: 'Blog',        href: '#', description: 'Writing about cloud and dev' },
  { icon: FaXTwitter,         label: 'Twitter / X', href: '#', description: 'Thoughts and updates' },
  { icon: FaFileAlt,          label: 'Resume',      href: '#', description: 'Download my CV' },
]

export default links
