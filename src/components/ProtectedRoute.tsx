import { Navigate } from "react-router-dom";

type ProtectedRouteProps = {
  children: React.ReactNode;
  requireCart?: boolean;
  requireTravellers?: boolean;
  requireBooking?: boolean;
};

function ProtectedRoute({
  children,
  requireCart = false,
  requireTravellers = false,
  requireBooking = false,
}: ProtectedRouteProps) {
  const cart = JSON.parse(localStorage.getItem("lumora-cart") || "[]");
  const travellers = sessionStorage.getItem("lumora-travellers");
  const booking = sessionStorage.getItem("lumora-booking");

  if (requireCart && cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  if (requireTravellers && !travellers) {
    return <Navigate to="/checkout/travellers" replace />;
  }

  if (requireBooking && !booking) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
