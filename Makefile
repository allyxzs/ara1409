.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1409 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1409 demo

grafico:
	./bin/ara1409 grafico > assets/grafico.svg

serve:
	./bin/ara1409 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1409 grafico > /tmp/ara1409-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1409-grafico-check.svg
	./bin/ara1409 demo > /dev/null
	./bin/ara1409 chart exemplo/observacao.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
