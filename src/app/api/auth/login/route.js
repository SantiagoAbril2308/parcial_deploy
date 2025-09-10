import { NextResponse } from 'next/server';
import pool from '@/lib/db';


export async function POST(request) {
    try {
        const { email, password } = await request.json();

       
        if (!email || !password) {
            return NextResponse.json({ message: 'Email y contraseña son requeridos' }, { status: 400 });
        }

        
        const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        const user = result.rows[0];

       

      
        
        if (!user || password !== user.password) { 
            return NextResponse.json({ message: 'Credenciales inválidas' }, { status: 401 });
        }

        
        const { password: _, ...userWithoutPassword } = user;

        
        return NextResponse.json({
            message: "Inicio de sesión exitoso",
            user: userWithoutPassword
        }, { status: 200 });

    } catch (error) {
        console.error('Error en la autenticación:', error);
        return NextResponse.json({ message: 'Error interno del servidor' }, { status: 500 });
    }
}