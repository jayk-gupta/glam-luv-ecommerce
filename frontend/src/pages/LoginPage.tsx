import LoginForm from "@/components/Login/LoginForm";

function LoginPage() {
  return (
    <div className="items-center justify-center flex w-full">
      <div className="w-full items-center flex gap-4 justify-center px-4 py-10 sm:py-24">
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
