function Header({ appTitle, studentName, regNumber, description }) {
  return (
    <header className="bg-blue-700 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold">{appTitle}</h1>

        <p className="mt-2 text-blue-100">{description}</p>

        {/* Student details */}
        <div className="mt-4 flex flex-col sm:flex-row sm:gap-6 text-sm text-blue-50">
          <p>
            <span className="font-semibold">Student Name:</span> {studentName}
          </p>

          <p>
            <span className="font-semibold">Registration No:</span> {regNumber}
          </p>
        </div>
      </div>
    </header>
  )
}

export default Header
