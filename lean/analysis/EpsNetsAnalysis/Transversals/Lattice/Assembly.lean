module

public import EpsNetsAnalysis.Transversals.Lattice.Ports

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset

open NetGraph

variable {I V E : Type} {s t : I} {P : I → ℤ × ℤ}

open Incidence

variable [Fintype V] [Fintype E] [Fintype I] {D : Incidence V E}


/-- 网格装配假设。顶点只读本顶点的端口，导线只读它的两个端口。
两种方向分别说明如何拆解可行图及如何将相容的局部方案拼回可行图。 -/
structure Assembly (D : Incidence V E) (P : I → ℤ × ℤ) where
  distinct : Function.Injective P
  C : ℕ
  positive : 0 < C
  k : E → ℕ
  hub : V → (E → Bool → Bool) → ℕ → Prop
  wire : E → Bool → Bool → ℕ → Prop
  hub_eq : ∀ v b b', (∀ e, D.left e = v → b e false = b' e false) →
    (∀ e, D.right e = v → b e true = b' e true) → hub v b = hub v b'
  hub_min : ∀ v b, IsLeast {n | hub v b n} (C - if D.active b v then 1 else 0)
  wire_min : ∀ e a b, IsLeast {n | wire e a b n} (k e+1 + if a=true ∧ b=true then 1 else 0)
  unpack : ∀ G, good (distP P) G → ∃ (b : Signal E) (p : V → ℕ) (q : E → ℕ),
    (∀ v, hub v b (p v)) ∧ (∀ e, wire e (b e false) (b e true) (q e)) ∧
    cost (forced (distP P)) + (∑ v, p v) + (∑ e, q e) ≤ cost G
  pack : ∀ (b : Signal E) (p : V → ℕ) (q : E → ℕ),
    (∀ v, hub v b (p v)) → (∀ e, wire e (b e false) (b e true) (q e)) →
    ∃ G, good (distP P) G ∧ cost G ≤ cost (forced (distP P)) + (∑ v, p v) + (∑ e, q e)

namespace Assembly
variable (A : Assembly D P)

def baseline :=
  cost (forced (distP P)) + Fintype.card V * A.C + ∑ e, (A.k e + 1)

def vertexCost (b : Signal E) (v : V) := A.C - if D.active b v then 1 else 0

def wireCost (b : Signal E) (e : E) := A.k e + 1 + if double b e then 1 else 0

theorem aligned (b : Signal E) (e : E) :
    A.wireCost b e = A.k e + 1 + if b e false = true ∧ b e true = true then 1 else 0 := by
  by_cases h : double b e
  · have f := h
    unfold double at f
    rw [wireCost,ite_eq_left h,ite_eq_left f]
  have f := h
  unfold double at f
  rw [wireCost,ite_eq_right h,ite_eq_right f]

def value (b : Signal E) := cost (forced (distP P)) +
  (∑ v, A.vertexCost b v) + (∑ e, A.wireCost b e)

theorem vertex_sum (b : Signal E) :
    (∑ v, A.vertexCost b v) + (D.chosen b).card = Fintype.card V * A.C := by
  rw [chosen,card_filter,← sum_add_distrib]
  calc
    _ = ∑ _v : V, A.C := by
      apply sum_congr rfl
      intro v _
      have g := A.positive
      unfold vertexCost
      split <;> omega
    _ = _ := by simp

theorem wire_sum (b : Signal E) :
    (∑ e, A.wireCost b e) = (∑ e, (A.k e+1)) + (penalties b).card := by
  rw [penalties,card_filter,← sum_add_distrib]
  rfl

theorem accounting (b : Signal E) :
    A.value b + (D.chosen b).card = A.baseline + (penalties b).card := by
  unfold value baseline
  rw [wire_sum]
  have h := A.vertex_sum b
  omega

theorem extract (G : Graph I) (h : good (distP P) G) :
    ∃ b, A.value b ≤ cost G := by
  obtain ⟨b,p,q,u,v,f⟩ := A.unpack _ h
  have hp (i) : A.vertexCost b i ≤ p i := (A.hub_min i b).2 (u i)
  have hq (e) : A.wireCost b e ≤ q e := by rw [aligned];exact (A.wire_min e (b e false) (b e true)).2 (v e)
  exact ⟨b,le_trans (add_le_add (add_le_add le_rfl (sum_le_sum fun i _ => hp i))
    (sum_le_sum fun e _ => hq e)) f⟩

theorem realize (b : Signal E) :
    ∃ G, good (distP P) G ∧ cost G ≤ A.value b :=
  A.pack b (A.vertexCost b) (A.wireCost b)
    (fun v => (A.hub_min v b).1) (fun e => by rw [aligned];exact (A.wire_min e (b e false) (b e true)).1)

theorem lower (G : Graph I) (g : good (distP P) G) :
    ∃ S, D.independent S ∧ A.baseline ≤ cost G + S.card := by
  obtain ⟨b,m⟩ := A.extract G g
  obtain ⟨S,q,u⟩ := D.delete_left b
  have v := A.accounting b
  exact ⟨S,q,by omega⟩

theorem upper (S : Finset V) (h : D.independent S) :
    ∃ G, good (distP P) G ∧ cost G + S.card ≤ A.baseline := by
  obtain ⟨G,q,e⟩ := A.realize (D.signal S)
  have v := A.accounting (D.signal S)
  rw [exact_signal,penalty_zero h,card_empty] at v
  exact ⟨G,q,by omega⟩

end Assembly

end
end EpsNets3D.Transversals.Lattice
