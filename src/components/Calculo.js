import React, { useState } from 'react';
import { Table } from 'react-bootstrap';

function DemoCalculoRemuneracion() {

    const [sueldoBruto, setSueldoBruto] = useState(0);
    const [gratificacionLegal, setGratificacionLegal] = useState(0);
    const [tipoPrevision, setTipoPrevision] = useState("");
    const [bonoColacion, setBonoColacion] = useState(0);
    const [bonoMovilizacion, setBonoMovilizacion] = useState(0);
    const [bonoViatico, setBonoViatico] = useState(0);

    // porcentajes
    const porcentajeSalud = tipoPrevision == 1 ? 0.07 : 0.1;
    const porcentajeSeguroCesantia = 0.03;
    const porcentajeImpuestoUnico = 0.01;

    // variables de resultado
    const resultadoBonoColacion = parseInt(bonoColacion);
    const resultadoBonoMovilizacion = parseInt(bonoMovilizacion);
    const resultadoBonoViatico = parseInt(bonoViatico);
    const resultadoSueldoImponible = parseInt(sueldoBruto) + parseInt(gratificacionLegal);
    const resultadoDescuentoAFP = resultadoSueldoImponible * 0.1;
    const resultadoDescuentoSalud = resultadoSueldoImponible * porcentajeSalud;
    const resultadoDescuentoSeguroCesantia = resultadoSueldoImponible * porcentajeSeguroCesantia;
    const resultadoDescuentoImpuestoUnico = resultadoSueldoImponible * porcentajeImpuestoUnico;

    // Liquido a pagar
    const liquidoAPagar = resultadoSueldoImponible + resultadoBonoColacion + resultadoBonoMovilizacion + resultadoBonoViatico - resultadoDescuentoAFP - resultadoDescuentoSalud - resultadoDescuentoSeguroCesantia - resultadoDescuentoImpuestoUnico;

    console.log(resultadoDescuentoSalud);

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

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='bonoColacion'>Bono colación</label>
                        <input className='form-control' id='bonoColacion' name='bonoColacion' placeholder='1000000' value={bonoColacion} onChange={(e) => setBonoColacion(e.target.value)} ></input>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='bonoMovilizacion'>Bono movilización</label>
                        <input className='form-control' id='bonoMovilizacion' name='bonoMovilizacion' placeholder='1000000' value={bonoMovilizacion} onChange={(e) => setBonoMovilizacion(e.target.value)} ></input>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='bonoViatico'>Bono viático</label>
                        <input className='form-control' id='bonoViatico' name='bonoViatico' placeholder='1000000' value={bonoViatico} onChange={(e) => setBonoViatico(e.target.value)} ></input>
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
                                <td>Salud ({(porcentajeSalud * 100).toFixed(1)}) %</td>
                                <td>{resultadoDescuentoSalud.toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td>4</td>
                                <td>Seguro cesantía ({(porcentajeSeguroCesantia * 100).toFixed(1)}%)</td>
                                <td>{resultadoDescuentoSeguroCesantia.toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td>5</td>
                                <td>Impuesto único ({(porcentajeImpuestoUnico * 100).toFixed(1)}%)</td>
                                <td>{resultadoDescuentoImpuestoUnico.toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td colSpan={2}>Líquido a pagar</td>
                                <td>{liquidoAPagar.toLocaleString()}</td>
                            </tr>
                        </tbody>
                    </Table>
                </div>
            </div>
        </div>

    );

}

export default DemoCalculoRemuneracion;