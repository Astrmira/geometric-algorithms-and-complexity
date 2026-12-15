module

public import EpsNetsAnalysis.Transversals.Depth.Draws

@[expose] public section

namespace EpsNets3D.Transversals.Depth
noncomputable section
open scoped Classical
open Finset Nav FreeSites Prob

variable {I A : Type} [Fintype I] {v : I → Space 3} {P : Law I} {β : ℝ}


def triples (n : ℕ) := (univ : Finset (Fin n × Fin n × Fin n)).filter
  fun q => q.1 ≠ q.2.1 ∧ q.1 ≠ q.2.2 ∧ q.2.1 ≠ q.2.2

def missing (n : ℕ) (H : Fin n → Fin n → Fin n → Prop) :=
  ∑ q ∈ triples n, if H q.1 q.2.1 q.2.2 then (1:ℝ) else 0

/-- 外部图论输入用有序互异三元组表示，计数两边同乘六。 -/
def Density (d : ℝ) :=
  ∀ e : ℝ, e < 1-d → ∃ n : ℕ, 5 ≤ n ∧
    ∀ H : Fin n → Fin n → Fin n → Prop, Spread H →
      (triples n).card * e < missing n H

theorem Caps.draw (B : Caps v P β) (n : ℕ) :
    ∃ z : Fin n → I, missing n (fun i j k => B.bad (z i) (z j) (z k)) ≤
      (triples n).card * (3*β) := by
  apply (Prob.product (fun _ : Fin n => P)).avg_exists
  simp only [missing,Law.avg_sum]
  refine le_trans (sum_le_sum (g:=fun _ => 3*β) ?_) (by simp)
  intro q t
  obtain ⟨a,b,c⟩ := (mem_filter.mp t).2
  exact B.three a b c

theorem depth [Nontrivial I] (v : I → Space 3) (P : Law I)
    {d : ℝ} (g : Density d) (b : 10*β ≤ 1) (a : 3*β ≤ 1-d) :
    ∃ i j, i ≠ j ∧ Deep v P β i j := by
  by_contra t
  obtain ⟨γ,l,⟨B⟩⟩ := light t
  obtain ⟨n,_,h⟩ := g (3*γ) (by linarith)
  obtain ⟨z,u⟩ := B.draw n
  exact (h _ (B.spread (by linarith) z)).not_ge u

/-- 加权分布上的线段深度。唯一外部条件是三元超图的 Turán 密度界。 -/
theorem segment [Nontrivial I] (v : I → Space 3) (P : Law I) (g : Density (38477/50000)) :
    ∃ i j, i ≠ j ∧ Deep v P (3841/50000) i j := depth v P g (by norm_num) (by norm_num)

end
end EpsNets3D.Transversals.Depth
