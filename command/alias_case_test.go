package command

import (
	"context"
	"testing"

	"github.com/senchabot-opensource/monorepo/model"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestCommandAliasCaseRoundTrip(t *testing.T) {
	ctx := context.Background()
	message := model.MessageData{PlatformEntityID: "channel-id", UserName: "tester"}
	var createdAliases []string

	_, err := AcmdaCommand(
		ctx,
		func(context.Context, string, string) (*string, error) {
			exists := "hello"
			return &exists, nil
		},
		func(_ context.Context, _ string, aliases []string, _ string, _ string) (*string, error) {
			createdAliases = append([]string(nil), aliases...)
			return nil, nil
		},
		func(string) bool { return false },
		message,
		"acmda",
		[]string{"Hello", "Hi", "!HI", "hi"},
	)
	require.NoError(t, err)
	assert.Equal(t, []string{"hi"}, createdAliases)

	var deletedAlias string
	_, err = DcmdaCommand(
		ctx,
		func(_ context.Context, alias string, _ string) (*string, error) {
			deletedAlias = alias
			return nil, nil
		},
		func(string) bool { return false },
		message,
		"dcmda",
		[]string{"Hi"},
	)
	require.NoError(t, err)
	assert.Equal(t, "hi", deletedAlias)
}
