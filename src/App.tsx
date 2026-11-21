import {ProjectForm} from "./components/project/ProjectForm.tsx";


export default function App() {
    return (
      <>
          <main className="flex flex-col">
              <header>
                  <img src="/logo.png" height={64} className="h-16 m-auto" />
              </header>
              <body className="flex flex-col items-center justify-center">
                <ProjectForm/>
              </body>
          </main>
      </>
  );
}
