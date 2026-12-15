module

public import EpsNetsAnalysis.Transversals.Lattice.Plans

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

namespace Track

/-- 两条相邻目标行中的其余覆盖量分别是 u、v。非指定的活跃连接至多计一次。 -/
def Ordinary (a b c : ℝ) : Prop :=
  0 ≤ c ∧ ∃ u v : ℝ, 1 ≤ a + b + u ∧ 1 ≤ a + b + v ∧ u + v ≤ 2*c

theorem ordinary_bound {a b c : ℝ} (h : Ordinary a b c) : Alternating 1 a b c := by
  obtain ⟨pos, u, v, h1, h2, h3⟩ := h
  exact Alternating.ordinary pos (by linarith)

/-- 各种轨道的局部覆盖量，给定的是列权重或普通点的两条行约束。 -/
def Reading : Track → ℝ → ℝ → ℝ → Prop
  | .two, a, b, c => ∃ z p q, Ordinary a z p ∧ Ordinary z b q ∧ c = p + z + q
  | .three, a, b, c => ∃ z w p q r, Ordinary a z p ∧ Ordinary z w q ∧
      Ordinary w b r ∧ c = p + z + q + w + r
  | .insert f, a, b, c => ∃ x, (∀ j, 0 ≤ x j) ∧ f.data.covers x ∧
      x f.left = a ∧ x f.right = b ∧ c = f.data.charge x
  | .join l r, a, b, c => ∃ z p q, l.Reading a z p ∧ r.Reading z b q ∧ c = p + z + q

theorem lower {t : Track} {a b c : ℝ} (h : t.Reading a b c) :
    Alternating t.length a b c := by
  induction t generalizing a b c with
  | two =>
    rw [Reading] at h
    obtain ⟨z,p,q,hp,hq,rfl⟩ := h
    exact (ordinary_bound hp).join (ordinary_bound hq)
  | three =>
    rw [Reading] at h
    obtain ⟨z,w,p,q,r,hp,hq,hr,rfl⟩ := h
    exact ((ordinary_bound hp).join (ordinary_bound hq)).join (ordinary_bound hr)
  | insert f =>
    rw [Reading] at h
    obtain ⟨x,pos,hit,rfl,rfl,rfl⟩ := h
    exact Alternating.core f.checked x pos hit (by simp [f.ports]) (by simp [f.ports])
  | join l r il ir =>
    rw [Reading] at h
    obtain ⟨z,p,q,hp,hq,rfl⟩ := h
    exact (il hp).join (ir hq)

def wireRead (t : Track) (a b : Bool) (cost : ℝ) :=
  ∃ c, t.Reading a.toNat b.toNat c ∧ cost = a.toNat + c + b.toNat

theorem lower_odd {t : Track} {k : ℕ} (hk : t.length = 2*k+1)
    {a b : Bool} {cost : ℝ} (h : t.wireRead a b cost) :
    ((↑(k+1 + if a = true ∧ b = true then 1 else 0 : ℕ)) : ℝ) ≤ cost := by
  obtain ⟨c,r,rfl⟩ := h
  have e := lower r
  rw [hk] at e
  have v := e.odd_wire
  cases a <;> cases b <;> norm_num [max_def] at v ⊢ <;> linarith

end Track

namespace Chart

/-- 顶点的三个端口由局部列号给出，active 为取值一的列集。 -/
def hubRead (active : Finset ℕ) (cost : ℝ) :=
  ∃ x, (∀ j, 0 ≤ x j) ∧ coreH.covers x ∧
     (∀ j ∈ coreH.ports, x j = if j ∈ active then 1 else 0) ∧ cost = coreH.charge x

theorem hub_lower {active : Finset ℕ} {cost : ℝ} (h : hubRead active cost) :
    ((↑(23 - if ∀ j ∈ coreH.ports, j ∈ active then 1 else 0 : ℕ)) : ℝ) ≤ cost := by
  obtain ⟨x,pos,hit,hx,rfl⟩ := h
  have base : coreH.base = 23 := rfl
  split_ifs with hall
  · have i : 476 ∈ coreH.ports := by exact List.mem_cons_self
    have q := lower checkedH x pos hit i
    rw [base, hx 476 i, ite_eq_left (hall 476 i)] at q
    norm_num at q ⊢
    linarith
  · push Not at hall
    obtain ⟨j,hj,hnot⟩ := hall
    have q := lower checkedH x pos hit hj
    rw [base, hx j hj, ite_eq_right hnot, add_zero] at q
    exact q

theorem hub_upper (active : Finset ℕ) :
    coreH.Plan active (23 - if ∀ j ∈ coreH.ports, j ∈ active then 1 else 0) :=
  primal_witness checkedH active

end Chart

end
end EpsNets3D.Transversals.Lattice
