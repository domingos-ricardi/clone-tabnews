import useSwr from "swr";
import DefaultLayout from "interface/DefaultLayout";
import { Banner, Heading, Stack } from "@primer/react";
import { Card } from "@primer/react/experimental";

async function fetchAPI(key) {
  const response = await fetch(key);
  const responseBody = await response.json();

  return responseBody;
}

export default function Status() {
  return (
    <DefaultLayout>
        <Stack gap="spacious">
          <Heading as="h1">Tab Status</Heading>
          <DatabaseStatus />
          <UpdateAt />
        </Stack>
    </DefaultLayout>
  );
}

function UpdateAt() {
  const { isLoading, data } = useSwr("/api/v1/status", fetchAPI, {
    refreshInterval: 2000,
  });

  let updateAtText = "Carregando...";

  if (!isLoading && data) {
    updateAtText = new Date(data.update_at).toLocaleString("pt-BR");
  }

  return <Banner variant="info">
    <Banner.Title>Última atualização: {updateAtText}</Banner.Title>
  </Banner>;
}

function DatabaseStatus() {
  const { isLoading, data } = useSwr("/api/v1/status", fetchAPI, {
    refreshInterval: 2000,
  });

  if (isLoading || !data) {
    return;
  }

  const database = data.dependencies.database;
  const dbVersion = database.version ?? "-";
  const maxConnections = database.max_connections;
  const openedConnections = database.opened_connections;

  return <Stack>
    <Heading as="h2" variant="medium">
      Database
    </Heading>
    <Stack direction={{ narrow: "vertical", regular: "horizontal" }}>
      <Stack.Item grow>
        <Card>
          <Card.Heading>Versão</Card.Heading>
          <Card.Description>{dbVersion}</Card.Description>
          <Card.Metadata>Versão do banco de dados</Card.Metadata>
        </Card>
      </Stack.Item>
      <Stack.Item grow>
        <Card>
          <Card.Heading>Conexões Máximas</Card.Heading>
          <Card.Description>{maxConnections}</Card.Description>
          <Card.Metadata>Máximo de conexões simultâneas</Card.Metadata>
        </Card>
      </Stack.Item>
      <Stack.Item grow>
        <Card>
          <Card.Heading>Conexões Abertas</Card.Heading>
          <Card.Description>{openedConnections}</Card.Description>
          <Card.Metadata>Conexões atualmente abertas</Card.Metadata>
        </Card>
      </Stack.Item>
    </Stack>
  </Stack>
  ;
}

