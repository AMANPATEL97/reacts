import React from 'react'

const App = () => {
  return (
    <>
    
    <nav class="navbar navbar-expand-sm bg-light navbar-light">
  <div class="container-fluid">
    <ul class="navbar-nav">
      <li class="nav-item">
        <a class="nav-link active" href="#">Active</a>
      </li>
     <li class="nav-item">
        <a class="nav-link" href="#">Link1</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">Link2</a>
      </li>
      <li class="nav-item">
        <a class="nav-link disabled" href="#">Disabled</a>
      </li>
    </ul>
  </div>
</nav>


<nav class="navbar navbar-expand-sm bg-dark navbar-dark">...</nav>


<nav class="navbar navbar-expand-sm bg-primary navbar-dark">...</nav>
    </>
  )
}

export default App
