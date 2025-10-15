import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../utils/utils';
import { login } from '../api/authApi';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const data = await login(username, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      localStorage.setItem('userId', data.userId);
      localStorage.setItem('name', data.name);
      
      if (data.role === 'ADMIN') {
        window.location.href = '/admin';
      } else if (data.role === 'TEACHER') {
        window.location.href = '/teacher';
      } else if (data.role === 'STUDENT') {
        window.location.href = '/student';
      }
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-black-light flex items-center justify-center p-4 relative overflow-hidden">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:50px_50px]",
          "[background-image:linear-gradient(to_right,#F59E0B_1px,transparent_1px),linear-gradient(to_bottom,#F59E0B_1px,transparent_1px)]"
        )}
        style={{ opacity: 0.1 }}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black-light [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      <div className="bg-secondary-dark rounded-lg shadow-2xl p-8 w-full max-w-md relative z-20">
        <h2 className="text-3xl font-bold text-center mb-6 text-accent">
          Attendance Tracker
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-light mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-light mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-primary-dark text-light border border-accent/30 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-light/70 hover:text-light"
              >
                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>
          </div>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded">
              {error}
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-accent hover:bg-accent/80 text-white font-bold py-3 rounded-lg transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
