import { NextResponse } from 'next/server';
import pool from '../../../lib/db'; 

/**
 * @description 
 * @param {Request} request 
 * @returns {Response} 
 */
export async function POST(request) {
  try {
    const { producto, cantidad } = await request.json();

  
    if (!producto || !cantidad) {
      return NextResponse.json(
        { message: 'Error: Faltan datos del pedido (nombre del producto o cantidad).' },
        { status: 400 }
      );
    }
    
    
    await pool.query('CALL registrar_pedido($1::varchar, $2::int)', [producto, cantidad]);

    return NextResponse.json({ message: 'Pedido registrado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('Error al registrar pedido:', error);
    return NextResponse.json(
      { message: `Error interno del servidor al registrar pedido: ${error.message}` },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { id_orders } = await request.json();


    if (!id_orders) {
      return NextResponse.json(
        { message: 'Error: Se requiere el ID del pedido para eliminarlo.' },
        { status: 400 }
      );
    }

    
    await pool.query('CALL eliminar_pedido_proc($1)', [id_orders]);

    return NextResponse.json({ message: 'Pedido eliminado exitosamente' }, { status: 200 });
  } catch (error) {
    console.error('Error al eliminar pedido:', error);
    return NextResponse.json(
      { message: `Error interno del servidor al eliminar pedido: ${error.message}` },
      { status: 500 }
    );
  }
}