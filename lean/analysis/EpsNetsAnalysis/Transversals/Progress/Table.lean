module

public import EpsNetsAnalysis.Transversals.Progress.Net

@[expose] public section
namespace EpsNets3D.Transversals.PrefixTable
open Radix PrefixBall PrefixGrid
noncomputable section

def RationalValue (x : ℝ) : Prop := ∃ r : ℚ, (r:ℝ) = x
def RationalPoint (x : ℝ × ℝ × ℝ) : Prop :=
  RationalValue x.1 ∧ RationalValue x.2.1 ∧ RationalValue x.2.2
def RationalBall (s : ContinuousBall3 ℝ) : Prop :=
  RationalPoint (s.cx,s.cy,s.cz) ∧ RationalValue s.rSq

variable {q d n : ℕ} {L B c e : ℝ}

private theorem weightQ (hB : RationalValue B) (hc : RationalValue c) (i : ℕ) :
    RationalValue (weight B c i) := by
  obtain ⟨u,rfl⟩ := hB
  obtain ⟨v,rfl⟩ := hc
  exact ⟨u^i*v, by simp [weight]⟩

private theorem wordQ (hB : RationalValue B) (hc : RationalValue c)
    (p : Fin n → ℕ) (w : Word n q) : RationalValue (code p B c w) := by
  choose r eq using fun i => weightQ hB hc (p i)
  refine ⟨∑ i, r i * (w i).val, ?_⟩
  simp [Radix.code,eq]

private theorem coords (a G K s u v : ℝ)
    (ha : RationalValue a) (hg : RationalValue G) (hk : RationalValue K)
    (hs : RationalValue s) (hu : RationalValue u) (hv : RationalValue v) :
    RationalPoint (site (a/8) G K s) ∧ RationalBall (ball u v) := by
  obtain ⟨a,rfl⟩ := ha
  obtain ⟨b,rfl⟩ := hg
  obtain ⟨c,rfl⟩ := hk
  obtain ⟨d,rfl⟩ := hs
  obtain ⟨u,rfl⟩ := hu
  obtain ⟨v,rfl⟩ := hv
  refine ⟨⟨⟨b+(a/8)*(1+(b^2+c^2-d^2/4)/2),?_⟩,⟨(a/8)^2*c,?_⟩,⟨(a/8)^2,?_⟩⟩,
    ⟨⟨⟨u,rfl⟩,⟨v,rfl⟩,⟨(1+u^2-v^2)/2,?_⟩⟩,⟨v^2+((1+u^2-v^2)/2)^2,?_⟩⟩⟩ <;>
    simp [site,offset,ball,radius,height]

theorem rational (h : Fin n) (w x y : Word n q) :
    let L : ℝ := 16*q
    let B := (L^n)^8
    let c := 1/B^n
    let e := L/(L^n)^3
    RationalPoint (point L B c e h w) ∧ RationalBall (query L B c e x y) := by
  intro L B c e
  have hl : RationalValue L := ⟨16*q,by simp [L]⟩
  have hb : RationalValue B := ⟨(((16:ℚ)*q)^n)^8,by simp [B,L]⟩
  have hc : RationalValue c := ⟨1/((((16:ℚ)*q)^n)^8)^n,by simp [c,B,L]⟩
  have he : RationalValue e := ⟨(16:ℚ)*q/(((16:ℚ)*q)^n)^3,by simp [e,L]⟩
  exact coords _ _ _ _ _ _ (weightQ hb hc (inc h))
    (wordQ hb hc inc (kept inc h w)) (wordQ hl he rev (kept rev h w))
    (weightQ hl he (rev h)) (wordQ hb hc inc y) (wordQ hl he rev x)

abbrev Labels (d q : ℕ) := Fin (d+1) × Word (d-1) q
abbrev Queries (d q : ℕ) := Word d q × Word d q

def extend (z : Fin q) (w : Word (d-1) q) (i : Fin (d+1)) : Fin q :=
  if h : 0 < i.val ∧ i.val < d then w ⟨i.val-1,by omega⟩ else z

def front (z : Fin q) (x : Word d q) (i : Fin (d+1)) : Fin q :=
  if h : 0 < i.val then x ⟨i.val-1,by omega⟩ else z

def back (z : Fin q) (y : Word d q) (i : Fin (d+1)) : Fin q :=
  if h : i.val < d then y ⟨i.val,h⟩ else z

private theorem pad (z : Fin q) : Function.Injective (@extend q d z) := by
  intro w v h
  funext i
  have eq := congrFun h (⟨i.val+1,by omega⟩ : Fin (d+1))
  simpa [extend,show i.val+1 < d by omega] using eq

theorem sizes (d q : ℕ) :
    Fintype.card (Labels d q) = (d+1)*q^(d-1) ∧
    Fintype.card (Queries d q) = q^(2*d) := by
  simp [Labels,Queries,Word,two_mul,pow_add]

def StrictAt (b : ContinuousBall3 ℝ) (p : ℝ × ℝ × ℝ) : Prop :=
  (p.1-b.cx)^2 + (p.2.1-b.cy)^2 + (p.2.2-b.cz)^2 ≠ b.rSq

private theorem outsideBoundary {a G K s u v : ℝ} (nz : power a G K s u v ≠ 0) :
    StrictAt (ball u v) (site a G K s) := by
  simp only [StrictAt,ball,site,radius,height]
  intro eq
  apply nz
  unfold power
  linarith only [eq]

-- 以两端为零的站点、左端为零的第一个词和右端为零的第二个词组成同一张表。
theorem simultaneous (hd : 1 ≤ d) (hq : 2 ≤ q) :
    let z : Fin q := ⟨0,by omega⟩
    ∃ f : Labels d q → ℝ × ℝ × ℝ, ∃ b : Queries d q → ContinuousBall3 ℝ,
      Function.Injective f ∧ (∀ i, RationalPoint (f i)) ∧ (∀ j, RationalBall (b j)) ∧
      ∀ i j, StrictAt (b j) (f i) ∧ ((b j).contains (f i) ↔
        Match i.1 (front z j.1) (back z j.2) (extend z i.2)) := by
  intro z
  let L : ℝ := 16*q
  let B := (L^(d+1))^8
  let c := 1/B^(d+1)
  let e := L/(L^(d+1))^3
  have n : 2 ≤ d+1 := by omega
  refine ⟨fun i => point L B c e i.1 (extend z i.2),
    fun j => query L B c e (front z j.1) (back z j.2),?_,?_,?_,?_⟩
  · intro i j eq
    have same : (i.1,extend z i.2) = (j.1,extend z j.2) := distinct n hq eq
    have p := congrArg Prod.fst same
    have r := congrArg Prod.snd same
    exact Prod.ext p (pad z r)
  · exact fun i => (rational i.1 (extend z i.2) (fun _ => z) (fun _ => z)).1
  · exact fun j => (rational 0 (fun _ => z) (front z j.1) (back z j.2)).2
  · intro i j
    have r := uniform n hq i.1 (extend z i.2) (front z j.1) (back z j.2)
    exact ⟨outsideBoundary r.1,r.2⟩

end
end EpsNets3D.Transversals.PrefixTable
