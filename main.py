import flet as ft


def main(page: ft.Page):
    page.title = "Jogo de Trânsito"
    page.window.width = 390
    page.window.height = 844
    page.horizontal_alignment = ft.CrossAxisAlignment.CENTER
    page.padding = 24
    page.fonts = {
        "Poppins": "https://github.com/google/fonts/raw/main/ofl/poppins/Poppins-Regular.ttf",
        "PoppinsBold": "https://github.com/google/fonts/raw/main/ofl/poppins/Poppins-Bold.ttf",
    }
    page.theme = ft.Theme(font_family="Poppins")
    page.dark_theme = ft.Theme(font_family="Poppins")

    email_field = ft.TextField(
        hint_text="exemplo@email.com ou 923000000",
        width=320,
        border=ft.OutlineInputBorder(border_radius=8),
    )

    pass_field = ft.TextField(
        hint_text="Digite a sua senha",
        password=True,
        can_reveal_password=True,
        width=320,
        border=ft.OutlineInputBorder(border_radius=8),
    )
    mensagem_erro = ft.Text("", color=ft.Colors.RED_400, size=13)

    def fazer_login(e):
        pass

    login_btn = ft.Button(
        "Entrar",
        on_click=fazer_login,
        width=320,
        height=50,
        style=ft.ButtonStyle(
            bgcolor=ft.Colors.BLUE_600,
            color=ft.Colors.WHITE,
            shape=ft.RoundedRectangleBorder(radius=8),
            text_style=ft.TextStyle(
                font_family="PoppinsBold",
                size=16,
            ),
        ),
    )

    formulario = ft.Column(
        controls=[
            ft.Image(src="img/8261.jpg", width=300, height=300),
            ft.Text("Email ou Número de Telefone", width=320),
            email_field,
            ft.Text("Senha", width=320),
            pass_field,
            mensagem_erro,
            login_btn,
        ],
        horizontal_alignment=ft.CrossAxisAlignment.CENTER,
        spacing=10,
    )

    page.add(formulario)


if __name__ == "__main__":
    ft.run(main)
