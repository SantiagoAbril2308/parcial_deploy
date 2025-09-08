import { NextResponse } from 'next/server';
import pool from '@/lib/db';
// import bcrypt from 'bcrypt'; // <-- ELIMINADO

export async function POST(request) {
    try {
        const { email, password } = await request.json();

        // Validar que los datos llegaron
        if (!email || !password) {
            return NextResponse.json({ message: 'Email y contraseña son requeridos' }, { status: 400 });
        }

        // 1. Buscar el usuario por su correo electrónico
        const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        const user = result.rows[0];

        // --- LÓGICA DE CONTRASEÑA MODIFICADA (SIN BCRYPT) ---

        // 2. Verificar si el usuario no existe O si la contraseña es incorrecta
        // Ahora se compara directamente el texto de la contraseña.
        if (!user || password !== user.password) { // <-- CAMBIO EN LA COMPARACIÓN
            // Si el usuario no se encontró O la contraseña no coincide, devolvemos un error.
            return NextResponse.json({ message: 'Credenciales inválidas' }, { status: 401 });
        }

        // 3. Si llegamos aquí, el login fue exitoso.
        const { password: _, ...userWithoutPassword } = user;

        // Devolvemos una respuesta de éxito con los datos del usuario.
        return NextResponse.json({
            message: "Inicio de sesión exitoso",
            user: userWithoutPassword
        }, { status: 200 });

    } catch (error) {
        console.error('Error en la autenticación:', error);
        return NextResponse.json({ message: 'Error interno del servidor' }, { status: 500 });
    }
}