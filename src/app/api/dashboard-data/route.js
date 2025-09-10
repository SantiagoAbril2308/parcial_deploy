import { NextResponse } from 'next/server';
import pool from '../../../lib/db';


export async function POST(request) {
    try {
        const { email, password } = await request.json();

       
        const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user) {
            return NextResponse.json({ message: 'Usuario no encontrado' }, { status: 404 });
        }

        
        if (password !== user.password) {
            return NextResponse.json({ message: 'Credenciales inválidas' }, { status: 401 });
        }

       
        return NextResponse.json({ message: 'Inicio de sesión exitoso', user }, { status: 200 });

    } catch (error) {
        console.error('Error en la autenticación:', error);
        return NextResponse.json({ message: 'Error interno del servidor' }, { status: 500 });
    }
}

export async function GET() {
    try {
       
        const [
            productosResult,
            pedidosResult,
            usuariosResult,
            clientesResult,
            ventasResult
        ] = await Promise.all([
            pool.query('SELECT * FROM productos ORDER BY id_product'),
            pool.query('SELECT * FROM pedidos ORDER BY id_orders DESC'),
            pool.query('SELECT * FROM usuarios ORDER BY id_user'),
            pool.query('SELECT * FROM clientes ORDER BY id_client'),
            pool.query('SELECT SUM(total) as total_ventas FROM pedidos')
        ]);

        const data = {
            usuarios: usuariosResult.rows,
            clientes: clientesResult.rows,
            productos: productosResult.rows,
            pedidos: pedidosResult.rows,
            ventasTotales: parseFloat(ventasResult.rows[0].total_ventas) || 0,
        };

        return NextResponse.json(data, { status: 200 });
    } catch (error) {
        console.error('Error al obtener datos del dashboard:', error);
        return NextResponse.json({ message: 'Error interno del servidor al obtener datos' }, { status: 500 });
    }
}
