import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useSessionTimeout } from '../../hooks/useSessionTimeout';

export function SessionTimeoutModal() {
  const { showWarning, countdown, stayLoggedIn, handleLogout } = useSessionTimeout();

  return (
    <Modal isOpen={showWarning} onClose={stayLoggedIn} title="Session Timeout Warning" size="sm">
      <p className="text-gray-600 mb-6">
        Your session will expire in <strong>{countdown}</strong> seconds due to inactivity.
      </p>
      <div className="flex gap-3 justify-end">
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
        <Button variant="teal" onClick={stayLoggedIn}>
          Stay Logged In
        </Button>
      </div>
    </Modal>
  );
}
