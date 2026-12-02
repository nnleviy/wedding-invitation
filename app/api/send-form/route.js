import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Проверка, что переменные окружения загрузились
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
      console.error('Отсутствуют переменные окружения GMAIL_USER или GMAIL_PASS');
      return NextResponse.json({ error: 'Ошибка конфигурации сервера' }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // Формируем текст письма из данных формы
    const guestName = `${body.firstName} ${body.lastName}`;
    const guestCount = body.guests || 'Не указано';
    const guestMessage = body.message || 'Нет';
    const guestEmail = body.email || 'Не указан';

    const mailOptions = {
      from: process.env.GMAIL_USER, // Убрали кавычки для надежности
      to: process.env.GMAIL_USER,   // Отправляем самому себе
      subject: `Новый ответ на анкету от ${guestName}`,
      text: `
        Новый ответ на анкету:
        
        Имя: ${guestName}
        Email: ${guestEmail}
        Количество гостей: ${guestCount}
        Пожелания/Аллергии: ${guestMessage}
      `,
      html: `
        <div style="font-family: sans-serif; padding: 20px; background: #f9f9f9;">
          <h3 style="color: #333; margin-bottom: 20px;">Новый ответ на анкету</h3>
          <p><strong>Имя:</strong> ${guestName}</p>
          <p><strong>Email:</strong> ${guestEmail}</p>
          <p><strong>Количество гостей:</strong> ${guestCount}</p>
          <p><strong>Пожелания/Аллергии:</strong> ${guestMessage}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Ошибка отправки почты:', error);
    return NextResponse.json({ error: 'Не удалось отправить письмо' }, { status: 500 });
  }
}