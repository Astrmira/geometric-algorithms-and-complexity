module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenGreedy
public import EpsNetsAnalysis.Transversals.Remaining.ElevenDihedral
public import EpsNetsAnalysis.Transversals.Remaining.ElevenRankWord
public import EpsNetsAnalysis.Transversals.Remaining.ElevenEdges

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {a b : I} {s : ℝ}
  {r f f' : ℕ → I} {m n i j : ℕ}

def rename (m t : ℕ) : ℕ → ℕ :=
  pairStart (if t.testBit 0 then 1 else 0) (if t.testBit 0 then 0 else 1)
    (fun i => turn m (t/4) (t.testBit 1) i + 2)

theorem Start.renamed (w : Start v f s m) (t : ℕ) (h : t/4 < m) :
    ∃ b, Start v (f ∘ rename m t) b m := by
  unfold Start at w
  obtain ⟨u,p⟩ := w.spin h (t.testBit 1)
  by_cases eq : t.testBit 0
  · refine ⟨-u,?_⟩
    unfold rename
    rw [ite_eq_left eq,ite_eq_left eq]
    exact p.swap
  refine ⟨u,?_⟩
  unfold rename
  rw [ite_eq_right eq,ite_eq_right eq]
  exact p

-- 任意一张面字表都可以用来筛选编号。没有假定实际使用的表是完备不变量。
structure Board (m : ℕ) (W : ℕ → ℕ) (n : ℕ) where
  I : Type
  [enum : Fintype I]
  v : I → Space 4
  f : ℕ → I
  s : ℝ
  hull : Hull v
  cover : Covered v
  wheel : Start v f s m
  uniq : OneTo f 11
  greedy : Steps v f m 11
  best : Best v f m W n

attribute [instance] Board.enum

theorem Hull.board (g : Hull v) (c : Covered v)
    (W : ℕ → ℕ → ℕ) (N : ℕ → ℕ) :
    ∃ m, 3 ≤ m ∧ m ≤ 9 ∧ Nonempty (Board m (W m) (N m)) := by
  obtain ⟨a,b,s,r,m,w⟩ := g.wheel
  obtain ⟨p,t,st,best⟩ := w.start.best (W m) (N m)
  obtain ⟨q,u,k,same⟩ := st.finish g
  have h : Best v q m (W m) (N m) := by
    intro l d start
    rw [← word_agree v (W m) same]
    exact best l d start
  exact ⟨m,w.lower,w.upper,⟨{ I := I, v := v, f := q, s := t, hull := g, cover := c, wheel := st.agree same, uniq := u, greedy := k, best := h }⟩⟩

end
end EpsNets3D.Transversals.Eleven
