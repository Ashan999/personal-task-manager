function Footer({ year }) {
  return (
    <footer className="bg-gray-800 text-gray-300 text-center py-4 mt-10">
      <p className="text-sm">
        &copy; {year} Personal Task Manager - Built with React & Tailwind CSS
      </p>
    </footer>
  )
}

export default Footer
