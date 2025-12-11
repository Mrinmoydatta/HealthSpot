export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center py-24">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-12">
        <h1 className="font-roboto text-4xl font-bold mb-8 text-center">Log In</h1>
        
        <form className="space-y-6">
          <div>
            <label className="block font-roboto text-xl mb-2">Email</label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
              placeholder="Enter your email"
            />
          </div>
          
          <div>
            <label className="block font-roboto text-xl mb-2">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg"
              placeholder="Enter your password"
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-black hover:bg-gray-900 text-white py-4 rounded-lg font-roboto text-xl font-bold transition-colors"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
