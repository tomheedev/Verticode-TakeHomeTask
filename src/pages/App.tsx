import {ProjectForm} from "./ProjectForm.tsx";

export default function App() {
  return (
      <>
          <main className="flex flex-col">
              <header>
                  <img src="/logo.png" height={64} className="h-16 m-auto" />
              </header>
              <ProjectForm />
          </main>
      </>
  );
}
