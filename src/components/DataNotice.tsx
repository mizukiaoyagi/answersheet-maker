import { ActionIcon, Anchor, List, Modal, Stack, Text } from '@mantine/core';
import { useState } from 'react';
import { FEEDBACK_URL } from '../lib/links';

/** ヘッダーの「ⓘ」。データの扱いと、意見の送り先を説明する */
export function DataNotice() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ActionIcon
        variant="subtle"
        color="gray"
        size="lg"
        aria-label="データの扱い・ご意見について"
        title="データの扱い・ご意見について"
        onClick={() => setOpen(true)}
      >
        ⓘ
      </ActionIcon>
      <Modal opened={open} onClose={() => setOpen(false)} title="データの扱いについて" centered>
        <Stack gap="md">
          <List spacing="xs">
            <List.Item>
              入力した内容（問題・模範解答・配点）は、外部に送信しません。すべてこのブラウザの中で処理します。
            </List.Item>
            <List.Item>
              入力した内容は、このパソコンのブラウザに自動で保存されます。タブやブラウザを閉じても、同じブラウザで開けば続きから使えます。
            </List.Item>
            <List.Item>
              別のパソコンやブラウザには引き継がれません。ブラウザの閲覧データを消すと、保存した内容も消えます。
            </List.Item>
            <List.Item>共用のパソコンでは、使い終わったら、「すべて削除」で入力内容を消してください。</List.Item>
          </List>
          {FEEDBACK_URL && (
            <Text size="sm">
              ご意見・ご要望は、
              <Anchor href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer">
                こちらのフォーム
              </Anchor>
              からお送りください。
            </Text>
          )}
        </Stack>
      </Modal>
    </>
  );
}
