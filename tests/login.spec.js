//Importando as bibliotecas necessárias do Playwright
import { test, expect } from '@playwright/test';

//Variável global para armazenar o URL da aplicação
const URL = "https://the-internet.herokuapp.com/login";

//Especificação de testes
test.describe('Login de usuário', () => {

    //Cenário de teste
    test('Deve autenticar um usuário com sucesso.', async ({page}) => {
        
        //Abrir a página de login
        await page.goto(URL);

        //Preencher o campo de usuário
        await page.locator('//*[@id="username"]').fill('tomsmith');

        //Preencher o campo de senha
        await page.locator('//*[@id="password"]').fill('SuperSecretPassword!');

        //Clicar no botão de login
        await page.locator('//*[@id="login"]/button').click();

        //Asserção de teste -> verificar se foi redirecionado para a página segura
        await expect(page).toHaveURL(/secure/);
        
        //Asserção de teste -> verificar se a mensagem de boas-vindas é exibida
        await expect(page.locator('//*[@id="content"]/div/h4')).toContainText('Welcome to the Secure Area.');
    });

    //Cenário de teste
    test('Deve verificar login inválido.', async ({page}) => {

        //Abrir a página de login
        await page.goto(URL);

        //Preencher o campo de usuário
        await page.locator('//*[@id="username"]').fill('teste123');

        //Preencher o campo de senha
        await page.locator('//*[@id="password"]').fill('SuperSecretPassword!');

        //Clicar no botão de login
        await page.locator('//*[@id="login"]/button').click();

        //Asserção de teste -> verificar se a mensagem de erro é exibida
        await expect(page.locator('//*[@id="flash"]')).toContainText('Your username is invalid!');
    });

    //Cenário de teste
    test('Deve verificar senha inválida.', async ({page}) => {

        //Abrir a página de login
        await page.goto(URL);

        //Preencher o campo de usuário
        await page.locator('//*[@id="username"]').fill('tomsmith');

        //Preencher o campo de senha
        await page.locator('//*[@id="password"]').fill('Teste2026!');

        //Clicar no botão de login
        await page.locator('//*[@id="login"]/button').click();

        //Asserção de teste -> verificar se a mensagem de erro é exibida
        await expect(page.locator('//*[@id="flash"]')).toContainText('Your password is invalid!');
    });

});

