import { useState } from "react";
import { Card, Form, Heading, Input, Label, Select } from "./styles";
import { Button } from "../Button";
import { useDispatch, useSelector } from "react-redux";
import { addTransaction } from "../../features/transactions/transactionSlice";

export const TransactionForm = () => {
  const [transactionType, setTransactionType] = useState("");
  const [transactionValue, setSetTransactionValue] = useState("");

  const dispatch = useDispatch(); // hook para disparar ações (actions) do Redux

  const createTransacion = (evt) => {
    evt.preventDefault();

    dispatch( // disparando a action
      addTransaction({ // action creator
        value: parseFloat(transactionValue),
        type: transactionType,
      })
    );
  };

  const transactionTypes = useSelector((state) => state.transactionTypes.types); // acessando o estado global do Redux
  console.log(transactionTypes);

  return (
    <Card>
      <Heading>Nova transação</Heading>
      <Form onSubmit={createTransacion}>
        <Select
          value={transactionType}
          onChange={(evt) => setTransactionType(evt.target.value)}
          required
        >
          <option value="" disabled hidden>
            Selecione o tipo de transação
          </option>
          {transactionTypes.map(
            (
              t // mapeando os tipos de transação do estado global
            ) => (
              <option key={t} value={t}>
                {t}
              </option>
            )
          )}
        </Select>
        <div>
          <Label>Valor</Label>
          <Input
            placeholder="00,00"
            t="number"
            value={transactionValue}
            onChange={(evt) => setSetTransactionValue(evt.target.value)}
            required
          />
        </div>
        <Button>Concluir transação</Button>
      </Form>
    </Card>
  );
};
