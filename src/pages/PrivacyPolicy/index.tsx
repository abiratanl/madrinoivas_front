import { Link } from 'react-router-dom';
import { Shield, Mail } from 'lucide-react';

const LAST_UPDATED = '11/12/2026';
const DPO_EMAIL = 'atendimento@madrinoivas.com.br';

export default function PrivacyPolicy() {
  return (
    <main className="pt-16 lg:pt-20 bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <header className="mb-10">
          <h1 className="flex items-center gap-3 text-3xl md:text-4xl font-bold text-gray-900 font-serif">
            <Shield className="w-8 h-8 text-madriGold" aria-hidden="true" />
            Política de Privacidade e Proteção de Dados
          </h1>
          <p className="mt-4 text-gray-600 leading-relaxed">
            A <strong>Madri Noivas Trajes a Rigor</strong> valoriza a privacidade e a segurança dos
            dados pessoais de seus clientes, visitantes e colaboradores. Esta Política de Privacidade
            descreve, de forma clara e transparente, como coletamos, utilizamos, armazenamos,
            compartilhamos e protegemos os seus dados pessoais, em conformidade com a Lei Geral de
            Proteção de Dados Pessoais — LGPD (Lei nº 13.709/2018).
          </p>
          <p className="mt-2 text-sm text-gray-500">Última atualização: {LAST_UPDATED}</p>
        </header>

        <div className="space-y-10 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10">
          <section aria-labelledby="pp-controller">
            <h2 id="pp-controller" className="text-xl font-semibold text-gray-900 mb-3">
              1. Controlador e Encarregado de Dados
            </h2>
            <p className="text-gray-600 mb-2">
              A controladora dos dados pessoais tratados neste site e em nossos sistemas de gestão é a
              rede de lojas <strong>Madri Noivas Trajes a Rigor</strong>, especializada na locação de
              vestidos de noiva, trajes de festa e trajes a rigor.
            </p>
            <p className="text-gray-600">
              O canal do nosso Encarregado pelo Tratamento de Dados Pessoais (DPO) é o e-mail{' '}
              <a href={`mailto:${DPO_EMAIL}`} className="text-madriGold hover:underline">
                {DPO_EMAIL}
              </a>
              , disponível para dúvidas, solicitações e exercício dos direitos do titular.
            </p>
          </section>

          <section aria-labelledby="pp-data">
            <h2 id="pp-data" className="text-xl font-semibold text-gray-900 mb-3">
              2. Dados Pessoais Coletados e Finalidades
            </h2>
            <p className="text-gray-600 mb-4">
              Coletamos apenas os dados estritamente necessários para a prestação dos nossos serviços
              de locação de trajes e para a gestão do relacionamento com os nossos clientes:
            </p>
            <div className="space-y-4 ml-2 md:ml-4">
              <div className="border-l-2 border-madriGold pl-4">
                <h3 className="font-semibold text-gray-900">Dados de cadastro e gestão de clientes</h3>
                <p className="text-gray-600">
                  Nome completo, CPF, RG, data de nascimento, gênero, endereço, telefone e e-mail.
                </p>
                <p className="text-gray-600">
                  <strong>Finalidade:</strong> identificação do cliente, gestão do cadastro em nosso
                  sistema, emissão de documentos fiscais e elaboração dos contratos de locação.
                </p>
              </div>

              <div className="border-l-2 border-madriGold pl-4">
                <h3 className="font-semibold text-gray-900">Contratos digitais de locação</h3>
                <p className="text-gray-600">
                  Dados do contrato de locação, peças alugadas, datas de retirada e devolução, valores
                  e assinatura (física ou eletrônica).
                </p>
                <p className="text-gray-600">
                  <strong>Finalidade:</strong> formalizar e executar o contrato de locação de trajes,
                  controlar reservas, retiradas, devoluções e transferências de peças entre lojas.
                </p>
              </div>

              <div className="border-l-2 border-madriGold pl-4">
                <h3 className="font-semibold text-gray-900">Imagens e mídias</h3>
                <p className="text-gray-600">
                  Fotografias de produtos, provas de trajes e demais imagens relacionadas ao atendimento,
                  armazenadas em serviços de nuvem contratados.
                </p>
                <p className="text-gray-600">
                  <strong>Finalidade:</strong> registro do estado das peças, apoio ao atendimento e à
                  escolha dos trajes, e divulgação da coleção (esta última apenas mediante
                  consentimento específico quando houver identificação de pessoas).
                </p>
              </div>

              <div className="border-l-2 border-madriGold pl-4">
                <h3 className="font-semibold text-gray-900">Comunicações de atendimento</h3>
                <p className="text-gray-600">
                  Mensagens trocadas por WhatsApp e e-mail, incluindo o envio e recebimento de
                  documentos (como comprovantes, contratos e documentos de identidade).
                </p>
                <p className="text-gray-600">
                  <strong>Finalidade:</strong> atendimento ao cliente, confirmação de reservas e
                  pagamentos, envio de contratos e esclarecimento de dúvidas.
                </p>
              </div>

              <div className="border-l-2 border-madriGold pl-4">
                <h3 className="font-semibold text-gray-900">Dados financeiros e de pagamento</h3>
                <p className="text-gray-600">
                  Forma de pagamento, histórico de pagamentos e parcelas.
                </p>
                <p className="text-gray-600">
                  <strong>Finalidade:</strong> processar o pagamento da locação, gerenciar
                  parcelamentos e cobrar eventuais valores previstos em contrato.
                </p>
              </div>

              <div className="border-l-2 border-madriGold pl-4">
                <h3 className="font-semibold text-gray-900">Dados de navegação</h3>
                <p className="text-gray-600">
                  Endereço IP, tipo de navegador e registros de acesso ao site.
                </p>
                <p className="text-gray-600">
                  <strong>Finalidade:</strong> segurança da aplicação, prevenção a fraudes e cumprimento
                  de obrigações legais de guarda de registros.
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="pp-legal-basis">
            <h2 id="pp-legal-basis" className="text-xl font-semibold text-gray-900 mb-3">
              3. Base Legal para o Tratamento
            </h2>
            <p className="text-gray-600 mb-4">
              O tratamento dos seus dados pessoais é realizado com fundamento nas hipóteses legais
              previstas nos artigos 7º e 11 da LGPD, em especial:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-600 ml-2 md:ml-4">
              <li>
                <strong>Execução de contrato (art. 7º, V):</strong> para cumprir as obrigações do
                contrato de locação de trajes firmado com você.
              </li>
              <li>
                <strong>Cumprimento de obrigação legal ou regulatória (art. 7º, II):</strong> para
                emissão de documentos fiscais e guarda de registros exigidos por lei.
              </li>
              <li>
                <strong>Legítimo interesse (art. 7º, IX):</strong> para a segurança dos nossos
                sistemas, prevenção a fraudes e melhoria dos nossos serviços, sempre respeitados os
                seus direitos e liberdades fundamentais.
              </li>
              <li>
                <strong>Consentimento (art. 7º, I):</strong> para finalidades específicas, como o uso
                de imagens em divulgações e o envio de comunicações promocionais, podendo ser revogado
                a qualquer momento.
              </li>
            </ol>
          </section>

          <section aria-labelledby="pp-sharing">
            <h2 id="pp-sharing" className="text-xl font-semibold text-gray-900 mb-3">
              4. Compartilhamento de Dados
            </h2>
            <p className="text-gray-600 mb-4">
              Não vendemos nem alugamos dados pessoais. O compartilhamento ocorre apenas quando
              necessário à prestação dos serviços, com:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-2 md:ml-4">
              <li>
                <strong>Provedores de armazenamento em nuvem:</strong> para hospedagem segura do
                sistema, do banco de dados e das imagens/mídias.
              </li>
              <li>
                <strong>Intermediadores de pagamento:</strong> para o processamento seguro das
                transações financeiras.
              </li>
              <li>
                <strong>Plataformas de comunicação (WhatsApp e e-mail):</strong> para o envio de
                mensagens, documentos e contratos no âmbito do atendimento.
              </li>
              <li>
                <strong>Lojas da rede Madri Noivas:</strong> para a gestão de reservas e
                transferências de produtos entre unidades.
              </li>
              <li>
                <strong>Autoridades públicas:</strong> quando exigido por lei, regulamento ou ordem
                judicial.
              </li>
            </ul>
          </section>

          <section aria-labelledby="pp-cookies">
            <h2 id="pp-cookies" className="text-xl font-semibold text-gray-900 mb-3">
              5. Cookies e Rastreadores de Terceiros
            </h2>
            <p className="text-gray-600">
              Este site não carrega rastreadores, pixels ou ferramentas de análise de terceiros sem o
              seu consentimento explícito. Utilizamos apenas recursos estritamente necessários ao
              funcionamento da aplicação (como o armazenamento local da sessão de autenticação). Caso
              venhamos a adotar ferramentas de análise ou marketing, solicitaremos o seu consentimento
              prévio e atualizaremos esta política.
            </p>
          </section>

          <section aria-labelledby="pp-retention">
            <h2 id="pp-retention" className="text-xl font-semibold text-gray-900 mb-3">
              6. Retenção dos Dados
            </h2>
            <p className="text-gray-600 mb-2">
              Mantemos os seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades
              descritas nesta política:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 ml-2 md:ml-4">
              <li>
                Os dados de cadastro e o histórico de locações permanecem ativos enquanto durar o seu
                relacionamento conosco.
              </li>
              <li>
                Dados fiscais, contábeis e contratuais podem ser conservados por prazos de 5 a 10 anos,
                conforme exigências legais, para fins de auditoria e defesa em processos.
              </li>
              <li>
                Registros de acesso à aplicação são conservados pelo prazo legal previsto no Marco
                Civil da Internet (Lei nº 12.965/2014).
              </li>
            </ul>
          </section>

          <section aria-labelledby="pp-security">
            <h2 id="pp-security" className="text-xl font-semibold text-gray-900 mb-3">
              7. Segurança da Informação
            </h2>
            <p className="text-gray-600">
              Adotamos medidas técnicas e administrativas adequadas para proteger os dados pessoais
              contra acessos não autorizados, perda, alteração ou vazamento, incluindo criptografia nas
              comunicações (HTTPS), controle de acesso por perfil de usuário, autenticação segura com
              senhas criptografadas e armazenamento em provedores de nuvem com padrões reconhecidos de
              segurança. Em caso de incidente de segurança relevante, comunicaremos os titulares e a
              Autoridade Nacional de Proteção de Dados (ANPD) nos termos da LGPD.
            </p>
          </section>

          <section aria-labelledby="pp-rights">
            <h2 id="pp-rights" className="text-xl font-semibold text-gray-900 mb-3">
              8. Direitos do Titular (art. 18 da LGPD)
            </h2>
            <p className="text-gray-600 mb-2">
              Você pode solicitar, a qualquer momento e de forma gratuita:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-2 md:ml-4">
              <li>Confirmação da existência de tratamento de dados;</li>
              <li>Acesso aos seus dados pessoais;</li>
              <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>
                Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em
                desconformidade com a lei;
              </li>
              <li>Portabilidade dos dados a outro fornecedor de serviço;</li>
              <li>Eliminação dos dados pessoais tratados com base no seu consentimento;</li>
              <li>
                Informação sobre as entidades públicas e privadas com as quais compartilhamos os seus
                dados;
              </li>
              <li>
                Informação sobre a possibilidade de não fornecer consentimento e sobre as consequências
                dessa negativa;
              </li>
              <li>Revogação do consentimento.</li>
            </ul>
          </section>

          <section aria-labelledby="pp-contact">
            <h2 id="pp-contact" className="text-xl font-semibold text-gray-900 mb-3">
              9. Canal de Contato do Encarregado
            </h2>
            <p className="text-gray-600">
              Para exercer os seus direitos ou esclarecer dúvidas sobre esta política, entre em contato
              com o nosso Encarregado pelo Tratamento de Dados Pessoais pelo e-mail{' '}
              <a
                href={`mailto:${DPO_EMAIL}`}
                className="inline-flex items-center gap-1 text-madriGold hover:underline"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {DPO_EMAIL}
              </a>
              . Responderemos às solicitações nos prazos previstos na legislação.
            </p>
          </section>

          <section aria-labelledby="pp-changes">
            <h2 id="pp-changes" className="text-xl font-semibold text-gray-900 mb-3">
              10. Alterações desta Política
            </h2>
            <p className="text-gray-600">
              Esta Política de Privacidade pode ser atualizada periodicamente para refletir melhorias
              nos nossos processos ou mudanças na legislação. A versão vigente estará sempre disponível
              nesta página, com a data da última atualização indicada no topo.
            </p>
          </section>

          <div className="border-t border-gray-200 pt-6">
            <Link to="/" className="text-madriGold hover:underline text-sm font-medium">
              ← Voltar para a página inicial
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
