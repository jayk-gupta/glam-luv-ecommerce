type ErrorProps = {
  error: unknown;
};

function Error({ error }: ErrorProps) {
  const err = error as {
    data?: {
      message?: string;
      email?: string[];
      password?: string[];
    };
  };

  return (
    <div className="text-red-500 mt-2 border">
      <p className="font-semibold">Error:</p>

      {typeof err.data?.message === "string" && (
        <p className="text-red-500">{err.data.message}</p>
      )}

      {Array.isArray(err.data?.email) && (
        <ul className="list-disc ml-5">
          {err.data.email.map((msg, i) => (
            <li key={`email-${i}`}>{msg}</li>
          ))}
        </ul>
      )}

      {Array.isArray(err.data?.password) && (
        <ul className="list-disc ml-5">
          {err.data.password.map((msg, i) => (
            <li key={`password-${i}`}>{msg}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Error;
