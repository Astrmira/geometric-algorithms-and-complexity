module

public import EpsNetsAnalysis.TwoB.Goal
public import EpsNetsAnalysis.TwoB.Envelopes

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {lo hi : ℝ}

/-- 四张仿射方向图，不用选极角切口。 -/
abbrev Patch := Bool × Bool

def signOf (a : Bool) : ℝ := if a then 1 else -1

def dir (p : Patch) (u : ℝ) : ℝ × ℝ :=
  if p.1 then (signOf p.2,u) else (u,signOf p.2)

def ray (p : Patch) (u r : ℝ) := (r*(dir p u).1,r*(dir p u).2)

theorem ray_inj (p : Patch) {u v r s : ℝ} (h : 0 < r)
    (eq : ray p u r = ray p v s) : u = v := by
  obtain ⟨a,b⟩ := p
  cases a <;> cases b <;> simp [ray,dir,signOf] at eq
  · rw [← eq.2] at eq
    exact mul_left_cancel₀ h.ne' eq.1
  · rw [← eq.2] at eq
    exact mul_left_cancel₀ h.ne' eq.1
  · rw [← eq.1] at eq
    exact mul_left_cancel₀ h.ne' eq.2
  · rw [← eq.1] at eq
    exact mul_left_cancel₀ h.ne' eq.2

theorem ray_rep (z : ℝ × ℝ) (hz : z ≠ (0,0)) :
    ∃ p u r, 0 < r ∧ z = ray p u r := by
  obtain ⟨x,y⟩ := z
  rcases lt_trichotomy x 0 with h | h | h
  · exact ⟨(true,false),y/(-x),-x,by linarith,by simp [ray,dir,signOf]; field_simp [h.ne]⟩
  · subst x
    have ny : y ≠ 0 := fun e => hz (Prod.ext rfl e)
    rcases lt_or_gt_of_ne ny with hy|hy
    · exact ⟨(false,false),0,-y,by linarith,by simp [ray,dir,signOf]⟩
    · exact ⟨(false,true),0,y,hy,by simp [ray,dir,signOf]⟩
  · exact ⟨(true,true),y/x,x,h,by simp [ray,dir,signOf]; field_simp⟩

def aspectA (E : Bucket lo hi) (p : Patch) (t : ℝ) : ℝ :=
  ((dir p t).1/E.val.a)^2 + ((dir p t).2/E.val.b)^2

def aspectB (E : Bucket lo hi) (p : Patch) (t : ℝ) : ℝ :=
  ((dir p t).1/E.val.a)*(E.val.cx/E.val.a) +
  ((dir p t).2/E.val.b)*(E.val.cy/E.val.b)

def slack0 (E : Bucket lo hi) := 1 - radialSq E.val (0,0)

theorem slack0_pos (E : Bucket lo hi) : 0 < slack0 E :=
  sub_pos.mpr ((radial_lt _ _).mpr E.property.2.2)

theorem aspect_pos (E : Bucket lo hi) (p : Patch) (t : ℝ) : 0 < aspectA E p t := by
  have a := E.val.a_pos
  have b := E.val.b_pos
  obtain ⟨i,j⟩ := p
  cases i <;> cases j <;> simp [aspectA,dir,signOf] <;> positivity

/-- 从原点沿射线到边界的正参数。方向在一张图内变化。 -/
def radius (E : Bucket lo hi) (p : Patch) (t : ℝ) : ℝ :=
  (aspectB E p t + Real.sqrt ((aspectB E p t)^2 + aspectA E p t * slack0 E)) / aspectA E p t

theorem radius_cont (E : Bucket lo hi) (p : Patch) : Continuous (radius E p) := by
  have h (t : ℝ) : aspectA E p t ≠ 0 := (aspect_pos E p t).ne'
  have a : Continuous (aspectA E p) := by
    unfold aspectA dir
    split <;> simp only <;> fun_prop
  have b : Continuous (aspectB E p) := by
    unfold aspectB dir
    split <;> simp only <;> fun_prop
  exact (b.add ((b.pow 2).add (a.mul continuous_const)).sqrt).div a h

theorem radius_pos (E : Bucket lo hi) (p : Patch) (t : ℝ) : 0 < radius E p t := by
  apply div_pos _ (aspect_pos E p t)
  apply neg_lt_iff_pos_add'.mp
  apply Real.lt_sqrt_of_sq_lt
  rw [neg_sq]
  exact lt_add_of_pos_right _ (mul_pos (aspect_pos E p t) (slack0_pos E))

theorem ray_quad (E : Bucket lo hi) (p : Patch) (t r : ℝ) :
    radialSq E.val (ray p t r) - 1 =
      aspectA E p t * r^2 - 2*aspectB E p t*r - slack0 E := by
  simp only [radialSq,ray,aspectA,aspectB,slack0]
  ring

theorem ray_eq (E : Bucket lo hi) (p : Patch) (t : ℝ) :
    radialSq E.val (ray p t (radius E p t)) = 1 := by
  have ha := aspect_pos E p t
  have hh := Real.sq_sqrt (show 0 ≤ (aspectB E p t)^2 + aspectA E p t * slack0 E from
    add_nonneg (sq_nonneg _) (mul_pos ha (slack0_pos E)).le)
  rw [← sub_eq_zero,ray_quad]
  unfold radius
  field_simp
  nlinarith only [hh]

theorem ray_inside (E : Bucket lo hi) (p : Patch) (t : ℝ) {r : ℝ} (hr : 0 < r) :
    inside E (ray p t r) ↔ r < radius E p t := by
  have eq := ray_quad E p t (radius E p t)
  rw [ray_eq,sub_self] at eq
  have mul :
      (radialSq E.val (ray p t r) - 1) * radius E p t =
      (r-radius E p t)*(aspectA E p t * r * radius E p t+slack0 E) := by
    rw [ray_quad]
    linarith only [congrArg (fun x => r*x) eq]
  have pos := radius_pos E p t
  have hp : 0 < aspectA E p t * r * radius E p t+slack0 E :=
    add_pos (mul_pos (mul_pos (aspect_pos _ _ _) hr) pos) (slack0_pos _)
  unfold inside
  rw [← radial_lt, ← sub_neg,← mul_lt_mul_iff_left₀ pos,zero_mul,mul,
    ← zero_mul (aspectA E p t * r * radius E p t + slack0 E),mul_lt_mul_iff_left₀ hp,sub_neg]

theorem patch_pop {X : Type} [Fintype X] (p : X → Patch) :
    ∃ v : Patch, Fintype.card X ≤ 4 * Fintype.card {x // p x = v} := by
  let c := fun v => Fintype.card {x // p x = v}
  obtain ⟨v,_,best⟩ := exists_max_image univ c univ_nonempty
  refine ⟨v,?_⟩
  have a : Fintype.card Patch = 4 := by decide
  rw [← Fintype.card_congr (Equiv.sigmaFiberEquiv p), Fintype.card_sigma]
  exact (sum_le_sum (s := univ) best).trans_eq
    (by rw [sum_const,card_univ,a,smul_eq_mul])

variable {n : ℕ}

theorem PairTable.nonzero (T : PairTable n) (h : 1 < Fintype.card T.X)
    (P : T.X → ℝ × ℝ) (F : T.V → Bucket lo hi)
    (rel : ∀ x i, inside (F i) (P x) ↔ i ∈ T.E x) (x : T.X) : P x ≠ (0,0) := by
  intro e
  obtain ⟨y,d⟩ := Fintype.exists_ne_of_one_lt_card h x
  apply d
  apply T.diff
  apply eq_of_subset_of_card_le _ (by rw [T.two,T.two])
  intro i _
  exact (rel x i).mp (by rw [e]; exact (F i).property.2.2)

def RadialWins (f : Bucket lo hi) (A : Finset (Bucket lo hi)) (p : Patch) (u : ℝ) :=
  f ∈ A ∧ ∀ g ∈ A, g ≠ f → radius g p u < radius f p u

theorem radial_wins {V : Type} {S E : Finset V} {i : V} (a : E ∩ S = {i})
    (F : V → Bucket lo hi) (p : Patch) (t r : ℝ)
    (rel : ∀ j, r < radius (F j) p t ↔ j ∈ E) : RadialWins (F i) (S.image F) p t := by
  have m : i ∈ E ∩ S := by rw [a]; simp
  obtain ⟨e,b⟩ := mem_inter.mp m
  refine ⟨mem_image_of_mem F b,?_⟩
  intro g hg ne
  obtain ⟨j,hj,rfl⟩ := mem_image.mp hg
  have v : j ∉ E := by
    intro h
    have u : j ∈ E ∩ S := mem_inter.mpr ⟨h,hj⟩
    rw [a,mem_singleton] at u
    exact ne (congrArg F u)
  exact (not_lt.mp (mt (rel j).mp v)).trans_lt ((rel i).mpr e)

/-- 四张方向图中同一张上产生许多互不重叠的换名区间。 -/
theorem ellipse_switches (hl : 0 < lo) (hh : lo < hi) (n : ℕ) (hn : 10 ≤ invAck n) :
    ∃ (A : Finset (Bucket lo hi)) (v : Patch) (W : Finset (ℝ × ℝ)),
      A.card ≤ n ∧ n*invAck n ≤ 1024*W.card+64 ∧
      (∀ p ∈ W, p.1 < p.2 ∧ ∃ f g, f ≠ g ∧ RadialWins f A v p.1 ∧ RadialWins g A v p.2) ∧
      ∀ p ∈ W, ∀ q ∈ W, p ≠ q → p.2 ≤ q.1 ∨ q.2 ≤ p.1 := by
  obtain ⟨T⟩ := many_pairs n hn
  obtain ⟨P,F,inj,rel⟩ := T.ellipse _ _ hl hh
  have u : ack 0 3 < n := by
    exact_mod_cast (invAck_gt.mp (show 0+1 < invAck n by omega))
  rw [ack_base] at u
  have cnt : 1 < Fintype.card T.X := by
    nlinarith only [T.many,Nat.mul_le_mul (show 7 ≤ n by omega) hn]
  choose p t r rp eq using fun x => ray_rep (P x) (T.nonzero cnt P F rel x)
  obtain ⟨v,frac⟩ := patch_pop p
  let Y := {x // p x = v}
  let z (x : Y) := t x.val
  let B (x : Y) := T.E x.val
  have rel' (x : Y) (i : T.V) : r x.val < radius (F i) v (z x) ↔ i ∈ B x := by
    have h := eq x.val
    rw [x.property] at h
    rw [← ray_inside _ _ _ (rp x.val)]
    exact (congrArg (inside (F i)) h.symm).to_iff.trans (rel _ _)
  have bi : Function.Injective B := fun _ _ e => Subtype.ext (T.diff e)
  have two (x : Y) : (B x).card = 2 := T.two _
  have same (x y : Y) (e : z x = z y) (l : r y.val ≤ r x.val) : x = y := by
    apply bi
    apply eq_of_subset_of_card_le _ (by rw [two,two])
    intro i hi
    have j := (rel' x i).mpr hi
    rw [e] at j
    exact (rel' _ i).mp (l.trans_lt j)
  have zi : Function.Injective z := by
    intro x y e
    rcases le_total (r y.val) (r x.val) with h|h
    · exact same _ _ e h
    · exact (same _ _ e.symm h).symm
  obtain ⟨S,I,hI,hp,hd⟩ := intervals z zi B two bi
  let g (b : Y × Y) := (z b.1,z b.2)
  have gi : Function.Injective g := fun _ _ e =>
    Prod.ext (zi (Prod.mk.inj e).1) (zi (Prod.mk.inj e).2)
  refine ⟨S.image F,v,I.image g,card_image_le.trans ((card_le_univ _).trans T.size),?_,?_,?_⟩
  · rw [card_image_of_injective _ gi]
    change Fintype.card T.X ≤ 4*Fintype.card Y at frac
    linarith only [T.many,frac,hI]
  · intro a h
    obtain ⟨b,hb,rfl⟩ := mem_image.mp h
    obtain ⟨lt,i,j,ne,e,f⟩ := hp _ hb
    exact ⟨lt,F i,F j,inj.ne ne,radial_wins e F v _ _ (rel' b.1),
      radial_wins f F v _ _ (rel' b.2)⟩
  · intro a ha b hb ne
    obtain ⟨i,hi,rfl⟩ := mem_image.mp ha
    obtain ⟨j,hj,rfl⟩ := mem_image.mp hb
    exact hd i hi j hj (fun h => ne (congrArg g h))

/-- 两条实际椭圆边界在此点相遇，且没有一条椭圆把它包进内部。 -/
def Exposed (A : Finset (Bucket lo hi)) (q : ℝ × ℝ) : Prop :=
  (∀ E ∈ A, ¬ inside E q) ∧
  ∃ E ∈ A, ∃ F ∈ A, E ≠ F ∧ radialSq E.val q = 1 ∧ radialSq F.val q = 1

theorem exposed_of_tie (p : Patch) (A : Finset (Bucket lo hi)) (t : ℝ)
    (u : TopTie (fun E => radius E p) A t) :
    ∃ r : ℝ, 0 < r ∧ Exposed A (ray p t r) := by
  obtain ⟨E,a,F,b,ne,e,h⟩ := u
  have pos := radius_pos E p t
  refine ⟨radius E p t,pos,fun G g => ?_,E,a,F,b,ne,ray_eq ..,?_⟩
  · rw [ray_inside _ _ _ pos]
    exact (h G g).not_gt
  · change radius E p t = radius F p t at e
    rw [e]
    exact ray_eq ..

theorem ellipse_union (hl : 0 < lo) (hh : lo < hi) (n : ℕ) (hn : 10 ≤ invAck n) :
    ∃ (A : Finset (Bucket lo hi)) (Z : Finset (ℝ × ℝ)), A.card ≤ n ∧
      n*invAck n ≤ 1024*Z.card+64 ∧ ∀ q ∈ Z, Exposed A q := by
  obtain ⟨A,v,W,na,nw,sw,dis⟩ := ellipse_switches hl hh n hn
  have h (p : ℝ × ℝ) (hp : p ∈ W) :
      ∃ t ∈ Set.Ioo p.1 p.2, TopTie (fun E => radius E v) A t := by
    obtain ⟨a,f,g,d,l,r⟩ := sw p hp
    exact top_tie a (fun E => radius E v) (fun i => radius_cont i _) d l r
  obtain ⟨Z,sz,g⟩ := disjoint_choices (l := Prod.fst) (r := Prod.snd) h dis
  choose r hr using fun t : ↥Z => exposed_of_tie v A t.val (g t.val t.property)
  let f (t : ↥Z) := ray v t.val (r t)
  have inj : Function.Injective f := fun i _ e => Subtype.ext (ray_inj v (hr i).1 e)
  refine ⟨A,univ.image f,na,?_,?_⟩
  · rw [card_image_of_injective _ inj,card_univ,Fintype.card_coe,sz]
    exact nw
  · intro q hq
    obtain ⟨i,_,rfl⟩ := mem_image.mp hq
    exact (hr i).2


end
end EpsNets3D.TwoB
