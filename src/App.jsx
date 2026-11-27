import './App.scss'

const lorem =
  'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae commodi tempora voluptates eos maxime inventore suscipit ipsum reiciendis, quidem quia at accusantium aliquid nihil placeat doloremque cupiditate esse ab odio?'

function App() {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-6">
          <div className="bg-primary text-white text-center rounded p-2">
            Primary color is #e67e22
          </div>
        </div>
        <div className="col-6">
          <div className="bg-secondary text-white text-center rounded p-2">
            Secondary color is #2c3e50
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-6">
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">Lorem ipsum dolor sit amet</h4>
            </div>
            <div className="card-body">
              <p className="card-text small">{lorem}</p>
            </div>
          </div>
        </div>
        <div className="col-6">
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">Lorem ipsum dolor sit amet</h4>
            </div>
            <div className="card-body">
              <p className="card-text small">{lorem}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
