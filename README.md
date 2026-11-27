# Atmanah Vivências

Use `npm ci` para instalar as dependências e `npm run dev` para abrir a versão local. Use `npm run build` para gerar a pasta `dist` e `npm run preview` para conferir a compilação.

Para testar a landing, instale o Chromium com `npx --no-install playwright install chromium` e rode `npm run test:e2e` após o build. O Playwright inicia a versão compilada na porta 3000 e salva as capturas de desktop e celular em `test-results/`.

A página usa React, Tailwind CSS, GSAP e Motion. Cormorant Garamond e Instrument Sans (SIL OFL 1.1) e as imagens são servidas localmente. GSAP usa a licença Standard da GreenSock. React, Tailwind CSS, Motion e Vite usam MIT.

As seis imagens vieram dos arquivos enviados pelo usuário. O logotipo recebido aparece no cabeçalho, no rodapé e no ícone da página. A foto original da abertura tem 1200 × 1600 px. A apresentação de Meditação é tipográfica. A arte marcada permanece no acervo local.

O posicionamento e as referências cromáticas foram conferidos no Instagram oficial (@atmanah.vivencias). O contato aponta para o Linktree divulgado na bio. A página não faz reservas.




As fotos em uso foram reexportadas dos JPEGs fornecidos, em WebP com variantes de 720 e 1200 px, sem ampliar os originais. Os pontos de enquadramento ficam no CSS.

A pasta fotos/editorial contém as versões tratadas e responsivas usadas na página. Os JPEGs fornecidos são os originais.

As imagens em fotos/estudio são as versões atuais, em 850, 1200 e 1800 px. A versão de 1800 px foi interpolada a partir dos originais de 1200 px para telas de alta densidade.
