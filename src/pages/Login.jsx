

export default function Login() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">
        Signin to your <br /> PopX account
      </h1>

      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="space-y-5">

        
        <div className="relative">
          <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-blue-600">
            Email Address
          </label>
          <input
            type="email"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:border-purple-600"
          />
        </div>

      
        <div className="relative">
          <label className="absolute -top-2 left-3 bg-white px-1 text-sm text-blue-600">
            Password
          </label>
          <input
            type="password"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:border-purple-600"
          />
        </div>

        <button className="w-full bg-gray-300 py-3 rounded text-gray-600 font-medium">
          Login
        </button>

      </div>
    </div>
  );
}
