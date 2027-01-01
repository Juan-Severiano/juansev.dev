"use client";

import Link from "next/link";
import { Icon } from "../components/Icon";
import { useLanguage } from "../components/LanguageProvider";
import "./ancestra.css";

type PageKind = "home" | "privacy" | "support";
const copy = {
  pt: {
    back: "Portfólio de Juan", home: "Ancestra", privacy: "Privacidade", support: "Suporte",
    intro: "Pessoas, memórias e gerações.",
    title: "Toda família tem uma história.",
    description: "Ancestra é um espaço para construir sua árvore genealógica e guardar as histórias de quem faz parte dela. Feito para iPhone e iPad, com as informações salvas no seu dispositivo.",
    homeNote: "Aplicativo em preparação para publicação na App Store.",
    privacyTitle: "As histórias são suas.", privacyIntro: "Esta política explica como a versão 1.0 do aplicativo Ancestra para iPhone e iPad trata as informações da sua família.",
    updated: "Atualizada em 11 de dezembro de 2026", developer: "Desenvolvido por Francisco Juan Severiano.",
    privacySections: [
      ["O que você escolhe guardar", "Você pode cadastrar nomes, anos de nascimento e falecimento, relações familiares, histórias e fotos. Esses dados são salvos no armazenamento local do aplicativo. O Ancestra não exige conta e não mantém um servidor com os dados da sua família."],
      ["Fotos escolhidas por você", "O aplicativo usa o seletor de fotos do sistema. Só recebe as imagens que você escolhe, sem solicitar acesso a toda a biblioteca. Uma cópia da imagem selecionada fica armazenada no aplicativo."],
      ["Sem anúncios ou rastreamento", "O Ancestra não usa anúncios, ferramentas de análise de comportamento, identificadores de publicidade ou rastreamento. O aplicativo não envia os nomes, datas, histórias ou fotos da sua árvore ao desenvolvedor ou a terceiros."],
      ["Backup do dispositivo", "O sistema da Apple pode incluir os dados locais em backups, conforme seus ajustes. O Ancestra não oferece sincronização própria entre dispositivos. O funcionamento e a proteção dos backups seguem os serviços e ajustes da Apple que você utiliza."],
      ["Seu controle sobre os dados", "Você pode editar as informações e remover pessoas no próprio aplicativo. Remover uma pessoa apaga os detalhes e as conexões dela; as demais pessoas são mantidas. Apagar o aplicativo também remove seus dados locais. Backups existentes são gerenciados pelos ajustes e serviços da Apple."],
      ["Informações de outras pessoas", "Ao registrar familiares, use informações e imagens que você tenha autorização para guardar. Tenha cuidado com dados pessoais e com informações de crianças. Os dados continuam no seu dispositivo e não são enviados ao desenvolvedor pelo aplicativo."],
      ["Quando você entra em contato", "Se você enviar um e-mail de suporte, o desenvolvedor receberá seu endereço e o conteúdo da mensagem pelo serviço de e-mail. Essas informações são usadas para responder à solicitação. Você pode pedir a exclusão dessas mensagens pelo mesmo contato. Evite enviar sua árvore, fotos de familiares ou outros dados pessoais quando não forem necessários."],
      ["Sobre esta página e futuras mudanças", "Esta política se refere ao aplicativo Ancestra. Estas páginas fazem parte do portfólio juansev.dev, que guarda a preferência de idioma no navegador e carrega os recursos visuais do site. Se o aplicativo passar a tratar dados de outra forma, esta política será atualizada antes da disponibilização da mudança."],
    ],
    contactTitle: "Dúvidas sobre privacidade?", contactText: "Fale diretamente com o desenvolvedor.",
    supportTitle: "Um pouco de ajuda para a sua árvore.", supportIntro: "Encontre os caminhos para começar, cuidar das memórias e resolver dúvidas do Ancestra.",
    faqs: [
      ["Como começo minha árvore?", "Na apresentação, escolha Começar minha árvore. Se preferir Explorar primeiro, use Adicionar a primeira pessoa na tela inicial. Só o nome é obrigatório; datas, foto e história podem ser preenchidas depois."],
      ["Como adiciono familiares?", "Toque em um retrato da árvore. Nos controles dessa pessoa, escolha Pais, Irmãos ou Filhos para adicionar um familiar. O novo cadastro fica ligado à pessoa que você escolheu e os galhos da árvore se ampliam."],
      ["Como encontro alguém ou ajusto a visualização?", "No canvas da árvore, arraste para navegar e use a pinça ou os botões de zoom. O botão de enquadrar centraliza a árvore. Use o botão de busca para encontrar alguém pelo nome e voltar até essa pessoa no canvas."],
      ["Posso corrigir ou remover um cadastro?", "Abra a história da pessoa e escolha Editar. Para apagar o cadastro, use Remover pessoa e confira a confirmação. A remoção apaga os detalhes e as conexões dessa pessoa, sem apagar os outros familiares."],
      ["Preciso saber todas as datas?", "Não. Deixe os anos em branco se não souber. Se informar datas, use anos válidos: o ano de falecimento deve ser igual ou posterior ao de nascimento."],
      ["Onde ficam as informações?", "No próprio dispositivo. Não existe conta ou sincronização do Ancestra. Os backups do sistema podem incluir os dados, conforme seus ajustes da Apple. Não apague o aplicativo para tentar corrigir um problema: isso remove os dados locais."],
      ["Uma foto não carregou. O que faço?", "Escolha a imagem novamente e aguarde o carregamento antes de salvar. Se o sistema mostrar um problema ao obter uma foto do iCloud, confira a conexão e tente outra imagem. O app permite salvar uma pessoa sem foto."],
      ["Encontrei um problema. Como aviso?", "Envie um e-mail com o modelo do dispositivo, a versão do iOS ou iPadOS, a versão do app e os passos para reproduzir o problema. Se anexar uma captura, oculte nomes, fotos e outras informações pessoais da sua família."],
    ],
    email: "Enviar e-mail de suporte", emailSubject: "Suporte Ancestra", license: "Licença da fonte Fraunces",
  },
  en: {
    back: "Juan’s portfolio", home: "Ancestra", privacy: "Privacy", support: "Support",
    intro: "People, memories and generations.",
    title: "Every family has a story.",
    description: "Ancestra is a place to build your family tree and keep the stories of the people in it. Made for iPhone and iPad, with your information saved on your device.",
    homeNote: "The app is being prepared for release on the App Store.",
    privacyTitle: "The stories are yours.", privacyIntro: "This policy explains how version 1.0 of the Ancestra app for iPhone and iPad handles your family information.",
    updated: "Updated December 11, 2026", developer: "Developed by Francisco Juan Severiano.",
    privacySections: [
      ["What you choose to keep", "You can add names, years of birth and death, family relationships, stories and photos. This information is saved in the app’s local storage. Ancestra does not require an account and does not maintain a server with your family data."],
      ["Photos you choose", "The app uses the system photo picker. It only receives the images you select, without requesting access to your entire library. A copy of the chosen image is stored in the app."],
      ["No advertising or tracking", "Ancestra does not use advertising, behavioral analytics, advertising identifiers or tracking. The app does not send the names, dates, stories or photos in your tree to the developer or third parties."],
      ["Device backups", "Apple’s system may include local data in device backups, depending on your settings. Ancestra does not provide its own sync between devices. Backup behavior and protection follow the Apple services and settings you use."],
      ["Your control over data", "You can edit information and remove people in the app. Removing a person deletes their details and connections; other people are kept. Deleting the app also removes its local data. Existing backups are managed through Apple’s settings and services."],
      ["Information about other people", "Only keep information and images you have permission to store. Take care with personal information and information about children. Data remains on your device and is not sent to the developer by the app."],
      ["When you contact support", "If you email support, the developer receives your email address and message through the email service. This information is used to respond to your request. You can request deletion of those messages through the same contact. Avoid sending your tree, family photos or other personal information unless needed."],
      ["This page and future changes", "This policy covers the Ancestra app. These pages are part of the juansev.dev portfolio, which stores your language preference in your browser and loads the site’s visual resources. If the app’s data practices change, this policy will be updated before the change is made available."],
    ],
    contactTitle: "A question about privacy?", contactText: "Contact the developer directly.",
    supportTitle: "A little help for your family tree.", supportIntro: "Find your way around Ancestra, care for your memories and get help.",
    faqs: [
      ["How do I start my tree?", "Choose Start my tree on the welcome screen. If you choose Explore first, use Add the first person on the home screen. Only a name is required; dates, a photo and a story can be added later."],
      ["How do I add relatives?", "Tap a portrait in the tree. In that person’s controls, choose Parents, Siblings or Children to add a relative. The new person is linked to the person you selected and the tree grows new branches."],
      ["How do I find someone or adjust the view?", "Drag the tree canvas to move around and pinch or use the zoom buttons. The fit button centers the tree. Use search to find someone by name and return to that person in the canvas."],
      ["Can I correct or remove a person?", "Open the person’s story and choose Edit. To delete the entry, choose Remove person and review the confirmation. This removes that person’s details and connections while keeping other relatives."],
      ["Do I need to know every date?", "No. Leave years blank when unknown. When you enter dates, use valid years: the year of death must be the same as or later than the birth year."],
      ["Where is my information stored?", "On your device. There is no Ancestra account or sync service. System backups may include the data, depending on your Apple settings. Do not delete the app to troubleshoot a problem: this removes its local data."],
      ["A photo did not load. What can I do?", "Choose the photo again and wait for it to load before saving. If the system reports a problem retrieving an iCloud photo, check your connection and try another image. You can save a person without a photo."],
      ["How do I report a problem?", "Email the device model, iOS or iPadOS version, app version and steps to reproduce the problem. Hide names, photos and other family information in any screenshot you attach."],
    ],
    email: "Email support", emailSubject: "Ancestra support", license: "Fraunces font license",
  },
};

export default function AncestraHelp({ kind }: { kind: PageKind }) {
  const { language, toggleLanguage } = useLanguage();
  const t = copy[language];
  const title = kind === "privacy" ? t.privacyTitle : kind === "support" ? t.supportTitle : t.title;
  const intro = kind === "privacy" ? t.privacyIntro : kind === "support" ? t.supportIntro : t.description;
  return <div className="ancestra-help">
    <a className="ancestra-skip" href="#ancestra-content">{language === "pt" ? "Ir para o conteúdo" : "Skip to content"}</a>
    <header className="ancestra-top">
      <Link href="/" className="ancestra-back"><Icon name="back"/> {t.back}</Link>
      <button type="button" onClick={toggleLanguage} aria-label={language === "pt" ? "Read in English" : "Ler em português"}>{language === "pt" ? "English" : "Português"}</button>
    </header>
    <main id="ancestra-content" className="ancestra-content">
      <a className="ancestra-brand" href="/ancestra"><img src="/ancestra/icon.png" width="56" height="56" alt="" />Ancestra</a>
      <nav aria-label={language === "pt" ? "Ancestra" : "Ancestra navigation"}>
        {(["home", "support", "privacy"] as const).map(item => <a key={item} href={item === "home" ? "/ancestra" : `/ancestra/${item}`} aria-current={kind === item ? "page" : undefined}>{t[item]}</a>)}
      </nav>
      <div className="ancestra-heading"><p className="ancestra-eyebrow">{t.intro}</p><h1>{title}</h1><p className="ancestra-intro">{intro}</p>{kind === "privacy" && <p className="ancestra-date">{t.updated}</p>}</div>
      {kind === "home" ? <div className="ancestra-home-links"><p>{t.homeNote}</p><a href="/ancestra/support">{t.support} <Icon name="right"/></a><a href="/ancestra/privacy">{t.privacy} <Icon name="right"/></a></div> : kind === "privacy" ? <article className="ancestra-prose">{t.privacySections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}</article> : <div className="ancestra-faqs">{t.faqs.map(([heading, text]) => <details key={heading}><summary>{heading}</summary><p>{text}</p></details>)}</div>}
      <aside className="ancestra-contact"><h2>{kind === "privacy" ? t.contactTitle : t.support}</h2><p>{t.contactText}</p><a href={`mailto:juan.developer@icloud.com?subject=${encodeURIComponent(t.emailSubject)}`}>{t.email}</a><span>juan.developer@icloud.com</span></aside>
    </main>
    <footer className="ancestra-footer"><p>{t.developer}</p><a href="/ancestra/font-license.txt">{t.license}</a></footer>
  </div>;
}
