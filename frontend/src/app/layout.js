import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../context/AuthContext';
import './globals.css';

export const metadata = {
  title: 'Task Manager',
  description: 'Stay on top of your work',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1c1c16',
                color: '#e8e8e0',
                border: '1px solid #2c2c24',
                borderRadius: '10px',
                fontSize: '13px',
              },
              success: { iconTheme: { primary: '#f59e0b', secondary: '#080808' } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
