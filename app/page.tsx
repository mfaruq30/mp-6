import { auth, signIn, signOut } from "../auth"

export default async function Home() {
  const session = await auth()

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-4xl font-bold mb-6">
          Simple OAuth App
        </h1>

        {session ? (
          <div className="space-y-4">
            <p className="text-xl">Welcome, {session.user?.name}</p>
            {session.user?.image && (
              <img
                src={session.user.image}
                alt="Profile"
                className="w-20 h-20 rounded-full mx-auto"
              />
            )}
            <p className="text-gray-500">{session.user?.email}</p>

            <form
              action={async () => {
                "use server"
                await signOut()
              }}
            >
              <button className="px-4 py-2 font-bold text-white bg-red-500 rounded hover:bg-red-700">
                Sign Out
              </button>
            </form>
          </div>
        ) : (
          <form
            action={async () => {
              "use server"
              await signIn("google")
            }}
          >
            <button className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700">
              Sign in with Google
            </button>
          </form>
        )}
      </main>
    </div>
  )
}
