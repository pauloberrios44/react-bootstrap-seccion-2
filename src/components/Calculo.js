import React, { useState } from 'react';
import { Table } from 'react-bootstrap';

function DemoCalculoRemuneracion() {

    const [sueldoBruto, setSueldoBruto] = useState(0);
    const [gratificacionLegal, setGratificacionLegal] = useState(0);
    const [tipoPrevision, setTipoPrevision] = useState("");

    // variables de resultado
    const resultadoSueldoImponible = parseInt(sueldoBruto) + parseInt(gratificacionLegal);
    const resultadoDescuentoAFP = resultadoSueldoImponible * 0.1;

    return (

        <div>
            <div className='row mt-3'>
                <div className='col-lg-12 text-center bg-secondary text-white rounded p-3'>
                    <h3>Demo cálculo de remuneraciones</h3>
                </div>
            </div>

            <div className='row'>
                <div className='col-lg-6'>
                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='sueldoBruto'>Sueldo bruto</label>
                        <input className='form-control' id='sueldoBruto' name='sueldoBruto' placeholder='1000000' value={sueldoBruto} onChange={(e) => setSueldoBruto(e.target.value)} ></input>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='gratificacionLegal'>Gratificación Legal</label>
                        <input className='form-control' id='gratificacionLegal' name='gratificacionLegal' placeholder='1000000' value={gratificacionLegal} onChange={(e) => setGratificacionLegal(e.target.value)} ></input>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='tipoPrevision'>Seleccione el tipo de previsión</label>
                        <select className='form-select' id="tipoPrevision" name='tipoPrevision' value={tipoPrevision} onChange={(e) => setTipoPrevision(e.target.value)}>
                            <option>Seleccione su previsión</option>
                            <option value={1}>Fonasa</option>
                            <option value={2}>Isapre</option>
                        </select>
                    </div>
                </div>

                <div className='col-lg-6'>
                    <h3 className='my-3'>Resultados</h3>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Concepto</th>
                                <th>Valor</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>Sueldo imponible</td>
                                <td>{resultadoSueldoImponible.toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>AFP</td>
                                <td>{resultadoDescuentoAFP.toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>Larry the Bird</td>
                                <td>@twitter</td>
                            </tr>
                        </tbody>
                    </Table>
                </div>
            </div>
        </div>

    );

}

export default DemoCalculoRemuneracion;