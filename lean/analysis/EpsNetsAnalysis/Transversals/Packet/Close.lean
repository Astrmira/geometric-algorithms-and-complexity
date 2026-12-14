module

public import EpsNetsAnalysis.Transversals.Packet.Base

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


variable [Fintype X] [Fintype L] [Fintype Ω]

namespace Sheet

variable (G : Sheet X L) (c : L → Bool)

omit [Fintype L] in
theorem maximize (x : X) : ∃ y, clear c (G.hit x y) ∧
    ∀ z, clear c (G.hit x z) → (G.hit x z).card ≤ (G.hit x y).card := by
  let T := univ.filter fun y => clear c (G.hit x y)
  obtain ⟨z,h⟩ := G.live c x
  obtain ⟨y,u,b⟩ := exists_max_image T (fun y => (G.hit x y).card)
    ⟨z,mem_filter.mpr ⟨mem_univ _,h⟩⟩
  exact ⟨y,(mem_filter.mp u).2,fun j l => b j (mem_filter.mpr ⟨mem_univ _,l⟩)⟩

omit [Fintype L] in
/-- 最高可得分的补数作为初始势，末端总收益受逐行最优路径之和控制。 -/
theorem close (h : G.bound n) :
    ∃ (s : X → Fin (n+1)) (y : X → X), (∀ x,clear c (G.hit x (y x))) ∧
    profit G c (fun x => (s x).val) ≤ ∑ x,((G.hit x (y x)).card:ℝ) := by
  choose y e u using G.maximize c
  let s (x : X) : Fin (n+1) := ⟨n-(G.hit x (y x)).card,by omega⟩
  let v (x : X) := (s x).val
  have b (t) : G.flow c v t ≤ n := by
    obtain ⟨x,a,l⟩ := G.route c v t
    have m := h x (y x)
    exact l.trans ((Nat.add_le_add_left (u x t a) (v x)).trans_eq (Nat.sub_add_cancel m))
  refine ⟨s,y,e,?_⟩
  rw [profit,funds,funds,←sum_sub_distrib]
  apply sum_le_sum
  intro x _
  rw [sub_le_iff_le_add]
  exact_mod_cast (b x).trans_eq (show n=(G.hit x (y x)).card+v x from (Nat.add_sub_of_le (h ..)).symm)

end Sheet

def robust (G : Sheet X L) (a b : ℝ) :=
  ∀ c : L → Bool, ∃ y : X → X, (∀ x,clear c (G.hit x (y x))) ∧
    demand a b c ≤ ∑ x,((G.hit x (y x)).card:ℝ)

theorem robust_le {G : Roll X L Ω} [DecidableEq X] [DecidableEq L]
    (g : G.safe η a b) (p : 0 < η) (e : ∀ z,(G.sheet z).bound n)
    (u : (Fintype.card ((L → Bool) × (X → Fin (n+1))):ℝ) ≤ exp (η*(q*Fintype.card L))) :
    ∃ z,robust (G.sheet z) (a-q) b := by
  obtain ⟨z,h⟩ := G.law.simultaneous
    (fun y : (L → Bool) × (X → Fin (n+1)) => fun z =>
      risk η a b (G.sheet z) y.1 (fun x => (y.2 x).val)) _ (fun y => g _ _) u
  refine ⟨z,fun c => ?_⟩
  obtain ⟨s,y,f,v⟩ := Sheet.close _ c (e z)
  refine ⟨y,f,le_trans ?_ v⟩
  have w := le_of_mul_le_mul_left (h (c,s)) p
  dsimp only at w
  rw [demand_explicit] at w ⊢
  linarith only [w]

end
end EpsNets3D.Transversals.Packet
